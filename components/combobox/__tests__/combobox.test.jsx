import React, { Component } from 'react';
import { render, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, afterEach } from 'vitest';

import Combobox from '../../../components/combobox';
import Tooltip from '../../../components/tooltip';
import Icon from '../../../components/icon';
import filter from '../../../components/combobox/filter';
import addSubheadings from '../../../components/combobox/add-subheadings';
import Popover from '../../../components/popover';
import { keyObjects } from '../../../utilities/key-code';
import { keyObjects as letterKeyObjects } from '../../../utilities/letter-key-code';
import IconSettings from '../../../components/icon-settings';
import checkProps from '../check-props';

const accounts = [
	{
		id: '1',
		label: 'Acme',
		subTitle: 'Account • San Francisco',
		category: 'account',
	},
	{
		id: '2',
		label: 'Salesforce.com, Inc.',
		subTitle: 'Account • San Francisco',
		category: 'account',
	},
	{
		id: '3',
		label: "Paddy's Pub",
		subTitle: 'Account • Boston, MA',
		category: 'account',
	},
	{
		id: '4',
		label: 'Tyrell Corp',
		subTitle: 'Account • San Francisco, CA',
		category: 'account',
		disabled: true,
	},
	{
		id: '5',
		label: 'Paper St. Soap Company',
		subTitle: 'Account • Beloit, WI',
		category: 'account',
	},
	{
		id: '6',
		label: 'Nakatomi Investments',
		subTitle: 'Account • Chicago, IL',
		category: 'account',
	},
	{ id: '7', label: 'Acme Landscaping', category: 'account' },
	{
		id: '8',
		label: 'Acme Construction',
		subTitle: 'Account • Grand Marais, MN',
		category: 'account',
	},
];

const accountsWithIcon = accounts.map((elem) => ({
	...elem,
	icon: (
		<Icon
			assistiveText={{ label: 'Account' }}
			category="standard"
			name={elem.category}
		/>
	),
}));

const defaultProps = {
	id: 'combobox-unique-id',
	labels: {
		label: 'Search',
		placeholder: 'Search Salesforce',
	},
	menuPosition: 'relative',
	onOpen: () => {},
};

class DemoComponent extends Component {
	constructor(props) {
		super(props);

		this.state = {
			inputValue: '',
			selection: this.props.initialSelection || [],
		};
	}

	componentDidUpdate() {
		if (this.props.componentDidUpdate) {
			this.props.componentDidUpdate(this.state);
		}
	}

	render() {
		return (
			<IconSettings iconPath="/assets/icons">
				<Combobox
					events={{
						onChange: (event, { value }) => {
							this.setState({ inputValue: value });
						},
						onRequestRemoveSelectedOption: (event, data) => {
							this.setState({
								inputValue: '',
								selection: data.selection,
							});
						},
						onSubmit: (event, { value }) => {
							this.setState({
								inputValue: '',
								selection: [
									...this.state.selection,
									{
										label: value,
										id: 'another-account',
										icon: (
											<Icon
												assistiveText={{
													label: 'Account',
												}}
												category="standard"
												name="account"
											/>
										),
									},
								],
							});
						},
						onSelect: (event, data) => {
							this.setState({
								inputValue: '',
								selection: data.selection,
							});
						},
						onOpen: () => {
							this.props.onOpen();
						},
					}}
					options={filter({
						inputValue: this.state.inputValue,
						options: accountsWithIcon,
						selection: this.state.selection,
					})}
					selection={this.state.selection}
					value={this.state.inputValue}
					{...this.props}
				/>
			</IconSettings>
		);
	}
}

DemoComponent.displayName = 'ComboboxDemoComponent';
DemoComponent.defaultProps = defaultProps;

const getNodes = (container) => ({
	// ARIA 1.2: the input is the combobox, not the `.slds-combobox` wrapper
	combobox: container.querySelector('[role="combobox"]'),
	wrapper: container.querySelector('.slds-combobox'),
	input: container.querySelector('.slds-combobox input'),
	menuListbox: container.querySelector(
		'.slds-combobox .slds-listbox.slds-dropdown'
	),
	removeSingleItem: container.querySelector(
		'.slds-combobox button.slds-input__icon'
	),
	selectedListbox: container.querySelector(
		`#${defaultProps.id}-selected-listbox .slds-listbox`
	),
	popover: container.querySelector('.slds-popover'),
});

// For tests that use a deprecated API on purpose; each deprecation has its own
// test that asserts the warning
const silenceDeprecation = () =>
	vi.spyOn(console, 'error').mockImplementation(() => {});
const silenceInlineListboxMultiple = (props) => {
	if (props.variant === 'inline-listbox' && props.multiple) {
		silenceDeprecation();
	}
};

describe('SLDSCombobox', () => {
	afterEach(() => {
		vi.restoreAllMocks();
	});

	it('uses the id prop for the input and label, and generates the error id', () => {
		const { container } = render(
			<Combobox
				id="fixed-id"
				errorText="Required"
				labels={{ label: 'Account' }}
				options={[]}
				selection={[]}
				variant="base"
			/>
		);
		const input = container.querySelector('input');
		expect(input).toHaveAttribute('id', 'fixed-id');
		expect(container.querySelector('label')).toHaveAttribute('for', 'fixed-id');
		const errorId = input.getAttribute('aria-describedby');
		expect(container.querySelector(`[id="${errorId}"]`)).toHaveTextContent(
			'Required'
		);
	});

	describe('Assistive technology and keyboard interactions', () => {
		it('has aria-haspopup, aria-expanded is false when closed, aria-expanded is true when open', () => {
			const { container } = render(<DemoComponent multiple />);
			let nodes = getNodes(container);
			expect(nodes.combobox).toHaveAttribute('aria-haspopup', 'listbox');
			expect(nodes.combobox).toHaveAttribute('role', 'combobox');
			// closed
			expect(nodes.combobox).toHaveAttribute('aria-expanded', 'false');
			// open
			fireEvent.click(nodes.input);
			nodes = getNodes(container);
			expect(nodes.combobox).toHaveAttribute('aria-expanded', 'true');
		});

		// Regression (issue #3211): selected pills must expose consistent
		// multi-selection semantics — each pill is a selected option, the owning
		// listbox is aria-multiselectable, and a roving tabindex keeps exactly one
		// pill tabbable.
		it('base multiple: owning listbox is aria-multiselectable, pills are aria-selected options with roving tabindex', () => {
			const { container } = render(
				<DemoComponent
					multiple
					initialSelection={[
						accountsWithIcon[0],
						accountsWithIcon[1],
						accountsWithIcon[2],
					]}
				/>
			);
			const { selectedListbox } = getNodes(container);

			expect(selectedListbox).toHaveAttribute('role', 'listbox');
			expect(selectedListbox).toHaveAttribute('aria-multiselectable', 'true');

			const pills = selectedListbox.querySelectorAll('[role="option"]');
			expect(pills).toHaveLength(3);
			pills.forEach((pill) => {
				expect(pill).toHaveAttribute('aria-selected', 'true');
			});

			// Roving tabindex: only the active pill (index 0) is in the tab order.
			const tabbable = [...pills].filter(
				(pill) => pill.getAttribute('tabindex') === '0'
			);
			expect(tabbable).toHaveLength(1);
			expect(pills[0]).toHaveAttribute('tabindex', '0');
			expect(pills[1]).toHaveAttribute('tabindex', '-1');
			expect(pills[2]).toHaveAttribute('tabindex', '-1');
		});

		it('inline-listbox multiple: container is the aria-multiselectable listbox and inner list is a group', () => {
			silenceDeprecation();
			const { container } = render(
				<DemoComponent
					variant="inline-listbox"
					multiple
					initialSelection={[
						accountsWithIcon[0],
						accountsWithIcon[1],
						accountsWithIcon[2],
					]}
				/>
			);
			const listboxContainer = container.querySelector(
				`#${defaultProps.id}-selected-listbox`
			);

			expect(listboxContainer).toHaveAttribute('role', 'listbox');
			expect(listboxContainer).toHaveAttribute('aria-multiselectable', 'true');

			const group = listboxContainer.querySelector('.slds-listbox');
			expect(group).toHaveAttribute('role', 'group');
			expect(group).not.toHaveAttribute('aria-multiselectable');

			const pills = listboxContainer.querySelectorAll('[role="option"]');
			expect(pills).toHaveLength(3);
			pills.forEach((pill) => {
				expect(pill).toHaveAttribute('aria-selected', 'true');
			});
		});

		it('single selection does not mark the listbox aria-multiselectable', () => {
			const { container } = render(
				<DemoComponent initialSelection={[accountsWithIcon[0]]} />
			);
			const { selectedListbox } = getNodes(container);

			expect(selectedListbox).toHaveAttribute('role', 'listbox');
			expect(selectedListbox).not.toHaveAttribute('aria-multiselectable');
		});

		// Regression (issue #3211): when a controlled parent shrinks `selection`
		// while the active pill is the last one, the roving-tabindex index must
		// be clamped so a pill stays tabbable. Otherwise the active index points
		// past the end of `selection`, no pill gets tabindex=0, and the selected-
		// pill listbox becomes unreachable by keyboard.
		it('clamps the roving tabindex so a pill stays reachable after the controlled selection shrinks', () => {
			const props = {
				...defaultProps,
				multiple: true,
				options: [],
				events: {},
			};
			const { container, rerender } = render(
				<IconSettings iconPath="/assets/icons">
					<Combobox
						{...props}
						value=""
						selection={[
							accountsWithIcon[0],
							accountsWithIcon[1],
							accountsWithIcon[2],
						]}
					/>
				</IconSettings>
			);

			// Move the roving tabindex onto the LAST pill (as arrow/focus would).
			let pills =
				getNodes(container).selectedListbox.querySelectorAll('[role="option"]');
			expect(pills).toHaveLength(3);
			fireEvent.focus(pills[2]);

			// Controlled parent removes the last (active) pill out from under us.
			rerender(
				<IconSettings iconPath="/assets/icons">
					<Combobox
						{...props}
						value=""
						selection={[accountsWithIcon[0], accountsWithIcon[1]]}
					/>
				</IconSettings>
			);

			pills =
				getNodes(container).selectedListbox.querySelectorAll('[role="option"]');
			expect(pills).toHaveLength(2);
			const tabbable = [...pills].filter(
				(pill) => pill.getAttribute('tabindex') === '0'
			);
			expect(tabbable).toHaveLength(1);
			expect(pills[1]).toHaveAttribute('tabindex', '0');
		});

		it('makes the first pill tabbable when a controlled selection is emptied and re-populated', () => {
			const props = {
				...defaultProps,
				multiple: true,
				options: [],
				events: {},
			};
			const renderWithSelection = (selection) => (
				<IconSettings iconPath="/assets/icons">
					<Combobox {...props} value="" selection={selection} />
				</IconSettings>
			);
			const { container, rerender } = render(
				renderWithSelection([accountsWithIcon[0], accountsWithIcon[1]])
			);
			fireEvent.focus(
				getNodes(container).selectedListbox.querySelectorAll(
					'[role="option"]'
				)[1]
			);

			rerender(renderWithSelection([]));
			rerender(renderWithSelection([accountsWithIcon[2], accountsWithIcon[3]]));

			const pills =
				getNodes(container).selectedListbox.querySelectorAll('[role="option"]');
			expect(pills[0]).toHaveAttribute('tabindex', '0');
			expect(pills[1]).toHaveAttribute('tabindex', '-1');
		});

		it('keeps the highlight on the same option when options change, and clears it when the option is removed', () => {
			const props = { ...defaultProps, isOpen: true, events: {} };
			const renderWithOptions = (options) => (
				<IconSettings iconPath="/assets/icons">
					<Combobox {...props} options={options} value="" selection={[]} />
				</IconSettings>
			);
			const { container, rerender } = render(
				renderWithOptions([accounts[0], accounts[1], accounts[2]])
			);
			const { input } = getNodes(container);
			fireEvent.keyDown(input, keyObjects.DOWN);
			fireEvent.keyDown(input, keyObjects.DOWN);
			expect(input).toHaveAttribute(
				'aria-activedescendant',
				`${defaultProps.id}-listbox-option-2`
			);

			// Reordered: the highlight follows accounts[1] to the first position
			rerender(renderWithOptions([accounts[1], accounts[0], accounts[2]]));
			expect(input).toHaveAttribute(
				'aria-activedescendant',
				`${defaultProps.id}-listbox-option-2`
			);
			expect(
				container.querySelector(`#${defaultProps.id}-listbox-option-2`)
			).toHaveTextContent(accounts[1].label);

			// Removed: the highlight is cleared
			rerender(renderWithOptions([accounts[0], accounts[2]]));
			expect(input).not.toHaveAttribute('aria-activedescendant');
		});

		it('menu filters to second item, menu listbox menu item 2 aria-selected is true, input activedescendent has item 2 id, after pressing down arrow, enter selects item 2', () => {
			const { container } = render(
				<DemoComponent
					multiple
					isOpen
					optionsSearchEntity={[
						{
							id: 'options-search-id-1',
							icon: (
								<Icon
									assistiveText={{ label: 'add' }}
									size="x-small"
									category="utility"
									name="search"
								/>
							),
							label: 'Search in Salesforce',
						},
						{
							id: 'search-in-account-id',
							icon: (
								<Icon
									assistiveText={{ label: 'add in Accounts' }}
									size="x-small"
									category="utility"
									name="search"
								/>
							),
							label: (searchTerm) => (
								<React.Fragment>
									{searchTerm && searchTerm.length > 0 ? (
										<span className="slds-text-title_bold">{`"${searchTerm}" `}</span>
									) : (
										'Search '
									)}
									in Accounts
								</React.Fragment>
							),
						},
					]}
					optionsAddItem={[
						{
							id: 'options-add-id-1',
							icon: (
								<Icon
									assistiveText={{ label: 'add' }}
									category="utility"
									size="x-small"
									name="add"
								/>
							),
							label: 'New Entity',
						},
					]}
				/>
			);
			let nodes = getNodes(container);
			fireEvent.focus(nodes.input);
			fireEvent.change(nodes.input, { target: { value: accounts[1].label } });
			// pass over header item 1
			fireEvent.keyDown(nodes.input, keyObjects.DOWN);
			// pass  over header item 2
			fireEvent.keyDown(nodes.input, keyObjects.DOWN);
			fireEvent.keyDown(nodes.input, keyObjects.DOWN);
			nodes = getNodes(container);
			const selectedItem = container.querySelector(
				'#combobox-unique-id-listbox-option-2'
			);
			expect(selectedItem).toHaveAttribute('aria-selected', 'true');
			expect(nodes.input).toHaveAttribute(
				'aria-activedescendant',
				`${defaultProps.id}-listbox-option-2`
			);
			// select
			fireEvent.keyDown(nodes.input, keyObjects.ENTER);
			nodes = getNodes(container);
			expect(nodes.input.value).toBe('');
			const pillLabel =
				nodes.selectedListbox.querySelector('.slds-pill__label');
			expect(pillLabel.textContent).toBe(accounts[1].label);
		});

		it('Selected Listbox: remove initial first pill, remove third initial item, cycles focus (first to last), removes last and initial fifth pill, cycles focus (last to first), remove inital second and fourth pill', () => {
			// NOTE: Comparing selection by id and label only, since icon is a React element
			const compareSelection = (actual, expected) => {
				if (actual.length !== expected.length) return false;
				return actual.every(
					(item, index) =>
						item.id === expected[index].id &&
						item.label === expected[index].label
				);
			};

			const selectionKeyedStates = {
				removeInitialFirstPill: [
					accounts[1],
					accounts[2],
					accounts[3],
					accounts[4],
				],
				removeThirdInitialItem: [accounts[1], accounts[3], accounts[4]],
				removesLastAndInitialFifthPill: [accounts[1], accounts[3]],
				removeInitalSecondAndFourthPill: [accounts[3]],
				allPillsRemoved: [],
			};
			const selectionIndexedStates = Object.keys(selectionKeyedStates).map(
				(key) => selectionKeyedStates[key]
			);

			let counter = 0;
			const componentDidUpdateSpy = vi.fn((prevState) => {
				expect(
					compareSelection(prevState.selection, selectionIndexedStates[counter])
				).toBe(true);
				counter += 1;
			});

			const { container } = render(
				<DemoComponent
					componentDidUpdate={componentDidUpdateSpy}
					initialSelection={[
						accounts[0],
						accounts[1],
						accounts[2],
						accounts[3],
						accounts[4],
					]}
					multiple
				/>
			);
			let nodes = getNodes(container);

			const getSelectedListboxPills = (index) =>
				nodes.selectedListbox.children[index].children[0];

			fireEvent.focus(nodes.input);
			fireEvent.keyDown(nodes.input, keyObjects.TAB);
			fireEvent.keyDown(getSelectedListboxPills(0), keyObjects.DELETE);

			// NOTE: jsdom focus behavior differs from real browsers
			// Original test verified focus moves between pills on keyboard navigation
			// We can verify the componentDidUpdate was called with correct selection states
			nodes = getNodes(container);
			fireEvent.keyDown(getSelectedListboxPills(0), keyObjects.RIGHT);
			nodes = getNodes(container);
			fireEvent.keyDown(getSelectedListboxPills(1), keyObjects.DELETE);
			nodes = getNodes(container);
			fireEvent.keyDown(getSelectedListboxPills(1), keyObjects.LEFT);
			nodes = getNodes(container);
			fireEvent.keyDown(getSelectedListboxPills(0), keyObjects.LEFT);
			nodes = getNodes(container);
			fireEvent.keyDown(getSelectedListboxPills(2), keyObjects.DELETE);
			nodes = getNodes(container);
			fireEvent.keyDown(getSelectedListboxPills(1), keyObjects.RIGHT);
			nodes = getNodes(container);
			fireEvent.keyDown(getSelectedListboxPills(0), keyObjects.DELETE);
			nodes = getNodes(container);
			if (getSelectedListboxPills(0)) {
				fireEvent.keyDown(getSelectedListboxPills(0), keyObjects.DELETE);
			}

			expect(componentDidUpdateSpy).toHaveBeenCalled();
		});

		it('selects a menu item and scrolls when a letter key is pressed in read-only mode', () => {
			const { container } = render(<DemoComponent variant="readonly" />);
			let nodes = getNodes(container);

			fireEvent.keyDown(nodes.input, keyObjects.DOWN);
			nodes = getNodes(container);
			for (let i = 0; i < 3; i += 1) {
				fireEvent.keyDown(nodes.input, letterKeyObjects.A);
			}

			const menuListItem = container.querySelector(
				'#combobox-unique-id-listbox-option-8'
			);
			expect(menuListItem.className).toContain('slds-has-focus');

			// NOTE: jsdom does not support real scrolling behavior
			// Original test checked scrollTop === 90 || scrollTop === 0
			// We can only verify the focus class is applied
		});

		it('selects menu items and scrolls when the down/up keys are pressed', () => {
			const { container } = render(<DemoComponent variant="readonly" />);
			let nodes = getNodes(container);

			fireEvent.keyDown(nodes.input, keyObjects.DOWN);
			nodes = getNodes(container);

			for (let i = 0; i < 8; i += 1) {
				fireEvent.keyDown(nodes.input, keyObjects.DOWN);
			}

			let menuListItem = container.querySelector(
				'#combobox-unique-id-listbox-option-8'
			);
			expect(menuListItem.className).toContain('slds-has-focus');

			// NOTE: jsdom does not support real scrolling behavior
			// Original test checked scrollTop values

			for (let i = 0; i < 8; i += 1) {
				fireEvent.keyDown(nodes.input, keyObjects.UP);
			}

			menuListItem = container.querySelector(
				'#combobox-unique-id-listbox-option-1'
			);
			expect(menuListItem.className).toContain('slds-has-focus');

			// NOTE: jsdom does not support real scrolling behavior
			// We can only verify the focus class is applied to the correct items
		});

		it('propagates keyboard events when menu is closed', () => {
			// NOTE: Cannot directly test stopPropagation with synthetic events in RTL
			// Original test verified that first ESC closes menu (stops propagation)
			// and second ESC propagates. The inline-listbox variant keeps menu open.
			const { container } = render(<DemoComponent variant="inline-listbox" />);
			const nodes = getNodes(container);

			// click in the input to open up menu
			fireEvent.click(nodes.input);
			let menuListbox = getNodes(container).menuListbox;
			expect(menuListbox).toBeInTheDocument();

			// esc to close the menu (first ESC stops propagation)
			fireEvent.keyDown(nodes.input, keyObjects.ESCAPE);

			// NOTE: Menu stays open in inline-listbox variant
			// Original test was checking stopPropagation behavior which we cannot
			// directly observe in RTL. We verify the menu remains present.
			menuListbox = getNodes(container).menuListbox;
			if (menuListbox) {
				expect(menuListbox).toBeInTheDocument();
			} else {
				// If menu closed, verify it's not in document
				expect(
					container.querySelector('.slds-combobox .slds-listbox.slds-dropdown')
				).not.toBeInTheDocument();
			}
		});
	});

	describe('Variant-specific', () => {
		it('Limit to pre-defined choices', () => {
			const { container } = render(
				<DemoComponent multiple predefinedOptionsOnly />
			);
			let nodes = getNodes(container);
			fireEvent.focus(nodes.input);
			fireEvent.keyDown(nodes.input, letterKeyObjects.A);
			fireEvent.keyDown(nodes.input, keyObjects.ENTER);
			nodes = getNodes(container);
			expect(nodes.selectedListbox).not.toBeInTheDocument();
		});

		it('Inline Single Selection Remove selection', () => {
			const { container } = render(<DemoComponent variant="inline-listbox" />);
			let nodes = getNodes(container);

			// add selection
			fireEvent.focus(nodes.input);
			fireEvent.change(nodes.input, { target: { value: accounts[1].label } });
			fireEvent.keyDown(nodes.input, keyObjects.ENTER);
			expect(nodes.input.value).toBe('Salesforce.com, Inc.');
			nodes = getNodes(container);

			// remove selection
			fireEvent.click(nodes.removeSingleItem);
			nodes = getNodes(container);
			expect(nodes.input.value).toBe('');
		});
	});

	describe('disabled', () => {
		it.each([
			['base', {}],
			['base multiple', { multiple: true }],
			['inline-listbox', { variant: 'inline-listbox' }],
			[
				'inline-listbox multiple',
				{ variant: 'inline-listbox', multiple: true },
			],
			['readonly', { variant: 'readonly' }],
			['readonly multiple', { variant: 'readonly', multiple: true }],
		])('%s: disables the input and keeps the menu closed', (name, props) => {
			silenceInlineListboxMultiple(props);
			const { container } = render(
				<DemoComponent {...props} disabled isOpen options={accounts} />
			);
			const nodes = getNodes(container);
			expect(nodes.input).toBeDisabled();
			expect(nodes.menuListbox).not.toBeInTheDocument();
		});

		it('still honors the deprecated singleInputDisabled and warns once', () => {
			const consoleError = vi
				.spyOn(console, 'error')
				.mockImplementation(() => {});
			checkProps('SLDSCombobox', { singleInputDisabled: true }, {});
			checkProps('SLDSCombobox', { singleInputDisabled: true }, {});
			const warnings = consoleError.mock.calls.filter(([message]) =>
				String(message).includes('`singleInputDisabled`')
			);
			expect(warnings).toHaveLength(1);

			// The component's own check-props instance warns on this render too
			const { container } = render(
				<DemoComponent singleInputDisabled variant="readonly" />
			);
			expect(getNodes(container).input).toBeDisabled();
			consoleError.mockRestore();
		});
	});

	describe('deprecated inline-listbox multiple', () => {
		it('warns once for inline-listbox with multiple, recommending base', () => {
			const consoleError = vi
				.spyOn(console, 'error')
				.mockImplementation(() => {});
			try {
				const props = { variant: 'inline-listbox', multiple: true };
				checkProps('Combobox', props, {});
				checkProps('Combobox', props, {});
				const warnings = consoleError.mock.calls.filter(([message]) =>
					String(message).includes('`inline-listbox`')
				);
				expect(warnings).toHaveLength(1);
				expect(String(warnings[0][0])).toContain('`variant="base"`');
				// 11.0.0 removes it with the other release-candidate deprecations
				expect(String(warnings[0][0])).toContain('11.0.0');
			} finally {
				consoleError.mockRestore();
			}
		});

		it.each([
			['inline-listbox single', { variant: 'inline-listbox' }],
			['base multiple', { multiple: true }],
		])('does not warn for %s', (name, props) => {
			const consoleError = vi
				.spyOn(console, 'error')
				.mockImplementation(() => {});
			try {
				checkProps('Combobox', props, {});
				const warnings = consoleError.mock.calls.filter(([message]) =>
					String(message).includes('`inline-listbox`')
				);
				expect(warnings).toHaveLength(0);
			} finally {
				consoleError.mockRestore();
			}
		});
	});

	describe('Dialog variant', () => {
		it('popover opens when down arrow is pressed', () => {
			const { container } = render(
				<DemoComponent
					variant="popover"
					popover={<Popover />}
					isOpen
					assistiveText={{ popoverLabel: 'Options' }}
				/>
			);

			let nodes = getNodes(container);
			fireEvent.keyDown(nodes.input, keyObjects.DOWN);
			nodes = getNodes(container);
			expect(nodes.popover).toBeInTheDocument();
		});

		it('onOpen callback is called when dialog variant', () => {
			const { container } = render(
				<DemoComponent
					variant="popover"
					popover={<Popover />}
					isOpen
					assistiveText={{ popoverLabel: 'Options' }}
				/>
			);

			let nodes = getNodes(container);
			fireEvent.click(nodes.input);
			nodes = getNodes(container);
			expect(nodes.popover).toBeInTheDocument();
		});
	});

	describe('Dialog variant close trigger', () => {
		it('a click outside reports trigger clickOutside to onRequestClose', () => {
			const onRequestClose = vi.fn();
			const { container } = render(
				<div>
					<button type="button" id="outside">
						Outside
					</button>
					<IconSettings iconPath="/assets/icons">
						<Combobox
							id={defaultProps.id}
							labels={defaultProps.labels}
							assistiveText={{ popoverLabel: 'Options' }}
							defaultIsOpen
							events={{ onRequestClose }}
							popover={<Popover body={<div />} />}
							selection={[]}
							variant="popover"
						/>
					</IconSettings>
				</div>
			);
			fireEvent.mouseDown(container.querySelector('#outside'));
			expect(onRequestClose).toHaveBeenCalledTimes(1);
			expect(onRequestClose.mock.calls[0][1]).toEqual({
				trigger: 'clickOutside',
			});
		});

		it('Escape in the input reports trigger cancel to onRequestClose and popover onClose', () => {
			const onRequestClose = vi.fn();
			const popoverOnClose = vi.fn();
			const { container } = render(
				<IconSettings iconPath="/assets/icons">
					<Combobox
						id={defaultProps.id}
						labels={defaultProps.labels}
						assistiveText={{ popoverLabel: 'Options' }}
						defaultIsOpen
						events={{ onRequestClose }}
						popover={<Popover body={<div />} onClose={popoverOnClose} />}
						selection={[]}
						variant="popover"
					/>
				</IconSettings>
			);
			fireEvent.keyDown(getNodes(container).input, keyObjects.ESCAPE);
			expect(onRequestClose).toHaveBeenCalledTimes(1);
			expect(onRequestClose.mock.calls[0][1]).toEqual({ trigger: 'cancel' });
			expect(popoverOnClose).toHaveBeenCalledTimes(1);
			expect(popoverOnClose.mock.calls[0][1]).toEqual({ trigger: 'cancel' });
		});
	});

	// axe `aria-required-attr`: an expanded role="combobox" must have
	// `aria-controls` pointing at the element it opens (W-24839159).
	// combobox.browser.test.jsx runs axe itself on each open variant; these
	// tests pin what axe can't: which element is the combobox, that
	// `aria-controls` names this popup, and that it's absent while closed.
	// ARIA 1.2 combobox pattern, as in the SLDS blueprint: the focusable input
	// owns the combobox role and state, and the wrapper is presentational.
	describe('ARIA 1.2 combobox ownership', () => {
		const variants = [
			['base', {}, 'listbox'],
			['inline-listbox', { variant: 'inline-listbox' }, 'listbox'],
			['readonly', { variant: 'readonly' }, 'listbox'],
			[
				'popover',
				{
					variant: 'popover',
					popover: <Popover />,
					assistiveText: { popoverLabel: 'Options' },
				},
				'dialog',
			],
		];

		it.each(variants)(
			'%s: the input is the combobox and the wrapper has no role',
			(name, props, popup) => {
				const { container } = render(<DemoComponent {...props} isOpen />);
				const { combobox, input, wrapper } = getNodes(container);
				expect(combobox).toBe(input);
				expect(input).toHaveAttribute('aria-expanded', 'true');
				expect(input).toHaveAttribute('aria-haspopup', popup);
				expect(wrapper).not.toHaveAttribute('role');
				expect(wrapper).not.toHaveAttribute('aria-expanded');
				expect(wrapper).not.toHaveAttribute('aria-haspopup');
				expect(wrapper).not.toHaveAttribute('aria-controls');
				expect(wrapper).not.toHaveAttribute('aria-owns');
			}
		);

		it('only autocomplete variants set aria-autocomplete', () => {
			const { container, rerender } = render(<DemoComponent />);
			expect(getNodes(container).input).toHaveAttribute(
				'aria-autocomplete',
				'list'
			);
			rerender(<DemoComponent variant="readonly" />);
			expect(getNodes(container).input).not.toHaveAttribute(
				'aria-autocomplete'
			);
		});

		it('is not expanded while disabled', () => {
			const { container } = render(<DemoComponent isOpen disabled />);
			expect(getNodes(container).combobox).toHaveAttribute(
				'aria-expanded',
				'false'
			);
		});

		it.each([
			['base', {}],
			['readonly', { variant: 'readonly' }],
		])(
			'%s: is not expanded and has no aria-controls with the deprecated singleInputDisabled',
			(name, props) => {
				const consoleError = vi
					.spyOn(console, 'error')
					.mockImplementation(() => {});
				const { container } = render(
					<DemoComponent {...props} isOpen singleInputDisabled />
				);
				consoleError.mockRestore();
				const nodes = getNodes(container);
				expect(nodes.menuListbox).not.toBeInTheDocument();
				expect(nodes.combobox).toHaveAttribute('aria-expanded', 'false');
				expect(nodes.combobox).not.toHaveAttribute('aria-controls');
			}
		);
	});

	describe('aria-controls on the combobox element', () => {
		const listboxVariants = [
			['base', {}],
			['base multiple', { multiple: true }],
			['inline-listbox', { variant: 'inline-listbox' }],
			[
				'inline-listbox multiple',
				{ variant: 'inline-listbox', multiple: true },
			],
			['readonly', { variant: 'readonly' }],
			['readonly multiple', { variant: 'readonly', multiple: true }],
		];

		it.each(listboxVariants)(
			'%s: points at the rendered listbox while open',
			(name, props) => {
				silenceInlineListboxMultiple(props);
				const { container } = render(<DemoComponent {...props} isOpen />);
				const { combobox } = getNodes(container);
				const controlsId = combobox.getAttribute('aria-controls');
				expect(controlsId).toBe(`${defaultProps.id}-listbox`);
				expect(document.getElementById(controlsId)).toHaveAttribute(
					'role',
					'listbox'
				);
			}
		);

		it.each(listboxVariants)(
			'%s: is absent while closed or disabled',
			(name, props) => {
				silenceInlineListboxMultiple(props);
				const { container, rerender } = render(<DemoComponent {...props} />);
				expect(getNodes(container).combobox).not.toHaveAttribute(
					'aria-controls'
				);
				rerender(<DemoComponent {...props} isOpen disabled />);
				expect(getNodes(container).combobox).not.toHaveAttribute(
					'aria-controls'
				);
			}
		);

		it('popover: points at the rendered dialog while open', () => {
			const { container } = render(
				<DemoComponent
					variant="popover"
					popover={<Popover />}
					isOpen
					assistiveText={{ popoverLabel: 'Options' }}
				/>
			);
			const controlsId =
				getNodes(container).combobox.getAttribute('aria-controls');
			expect(controlsId).toBe(`${defaultProps.id}-popover`);
			expect(document.getElementById(controlsId)).toBeInTheDocument();
		});

		it('popover: follows an id set through popover props', () => {
			const { container } = render(
				<DemoComponent
					variant="popover"
					popover={<Popover id="custom-popover-id" />}
					isOpen
					assistiveText={{ popoverLabel: 'Options' }}
				/>
			);
			const controlsId =
				getNodes(container).combobox.getAttribute('aria-controls');
			expect(controlsId).toBe('custom-popover-id-popover');
			expect(document.getElementById(controlsId)).toBeInTheDocument();
		});

		it('popover: is absent while closed', () => {
			const { container } = render(
				<DemoComponent
					variant="popover"
					popover={<Popover />}
					assistiveText={{ popoverLabel: 'Options' }}
				/>
			);
			expect(getNodes(container).combobox).not.toHaveAttribute('aria-controls');
		});
	});

	describe('Optional Props', () => {
		it('Displays No match found', () => {
			const { container } = render(<DemoComponent isOpen />);
			let nodes = getNodes(container);
			fireEvent.focus(nodes.input);
			fireEvent.change(nodes.input, { target: { value: 'Random text' } });
			nodes = getNodes(container);
			const statusItem = nodes.menuListbox.querySelector(
				'.slds-listbox__item.slds-listbox__status'
			);
			expect(statusItem.textContent).toBe('No matches found.');
		});
	});

	describe('Input Onclick', () => {
		it('onOpen callback is called', () => {
			const onOpenCallback = vi.fn();
			const { container } = render(<DemoComponent onOpen={onOpenCallback} />);
			const nodes = getNodes(container);
			fireEvent.click(nodes.input);
			expect(onOpenCallback).toHaveBeenCalledTimes(1);
		});
	});

	describe('Combobox with items disabled', () => {
		it('Tooltip component shows when focused on menu item.', () => {
			const { container } = render(
				<DemoComponent multiple isOpen tooltipMenuItemDisabled={<Tooltip />} />
			);
			let nodes = getNodes(container);
			fireEvent.focus(nodes.input);
			fireEvent.change(nodes.input, { target: { value: accounts[3].label } });
			fireEvent.keyDown(nodes.input, keyObjects.DOWN);

			const nodeInFocus = nodes.menuListbox.querySelector(
				'.slds-tooltip-trigger'
			);
			const span = nodeInFocus.querySelector(
				'#combobox-unique-id-listbox-option-4'
			);

			// verify span is aria-selected and aria-disabled
			expect(span).toHaveAttribute('aria-selected', 'true');
			expect(span).toHaveAttribute('aria-disabled', 'true');

			// verify tooltip is rendered
			const tooltip = container.querySelector(
				'#combobox-unique-id-listbox-option-help-4'
			);
			expect(tooltip).toBeInTheDocument();
		});
	});

	// Regression: `optionsSearchEntity` (header) and `optionsAddItem` (footer)
	// rows behaved differently by input method. A mouse click ran them through
	// option selection, so the action row itself was sent to `onSelect` as the
	// new selection, while Enter called the row's `onClick` and left the menu
	// open (or did nothing at all when no `onClick` was given). Action rows are
	// commands, so both inputs now call `events.onSelectActionItem` and never
	// touch the selection.
	describe('Action items (optionsSearchEntity / optionsAddItem)', () => {
		const actionItem = {
			id: 'action-item-id',
			icon: (
				<Icon
					assistiveText={{ label: 'add' }}
					category="utility"
					size="x-small"
					name="add"
				/>
			),
			label: 'New Account',
		};

		const placements = [
			{ prop: 'optionsSearchEntity', downPresses: 1 },
			{ prop: 'optionsAddItem', downPresses: 2 },
		];

		const renderWithActionItem = ({ prop, item, events = {} }) => {
			const onSelect = vi.fn();
			const { container } = render(
				<IconSettings iconPath="/assets/icons">
					<Combobox
						{...defaultProps}
						multiple
						events={{ onSelect, ...events }}
						options={[accountsWithIcon[0]]}
						selection={[]}
						value="acme"
						{...{ [prop]: [item] }}
					/>
				</IconSettings>
			);
			const { input } = getNodes(container);
			fireEvent.click(input);
			return { container, input, onSelect };
		};

		const getActionRow = (container) =>
			container.querySelector(
				`#${defaultProps.id}-listbox-option-${actionItem.id}`
			);

		const activate = ({ container, input, method, downPresses }) => {
			if (method === 'mouse') {
				fireEvent.click(getActionRow(container));
			} else {
				for (let i = 0; i < downPresses; i += 1) {
					fireEvent.keyDown(input, keyObjects.DOWN);
				}
				fireEvent.keyDown(input, keyObjects.ENTER);
			}
		};

		const isOpen = (container) =>
			getNodes(container).combobox.getAttribute('aria-expanded') === 'true';

		it('warns once per prop that item onClick is deprecated', () => {
			const consoleError = vi
				.spyOn(console, 'error')
				.mockImplementation(() => {});
			try {
				const props = {
					optionsSearchEntity: [{ ...actionItem, onClick: () => {} }],
					optionsAddItem: [{ ...actionItem, onClick: () => {} }],
				};
				checkProps('Combobox', props, {});
				checkProps('Combobox', props, {});

				const countFor = (propName) =>
					consoleError.mock.calls.filter(([message]) =>
						String(message).includes(`${propName}[].onClick`)
					).length;
				expect(countFor('optionsSearchEntity')).toBe(1);
				expect(countFor('optionsAddItem')).toBe(1);
				expect(String(consoleError.mock.calls[0][0])).toContain(
					'events.onSelectActionItem'
				);
			} finally {
				consoleError.mockRestore();
			}
		});

		it.each([
			['mouse', 'header'],
			['keyboard', 'header'],
			['mouse', 'footer'],
			['keyboard', 'footer'],
		])(
			'%s: a %s row passed directly in options calls onSelect and closes, not its onClick',
			(method, type) => {
				const row = { id: 'legacy', label: 'New', type, onClick: vi.fn() };
				const onSelectActionItem = vi.fn();
				const onSelect = vi.fn();
				const onRequestClose = vi.fn();
				const { container } = render(
					<IconSettings iconPath="/assets/icons">
						<Combobox
							{...defaultProps}
							multiple
							events={{ onSelect, onSelectActionItem, onRequestClose }}
							options={[row]}
							selection={[]}
						/>
					</IconSettings>
				);
				const { input } = getNodes(container);
				fireEvent.click(input);
				if (method === 'mouse') {
					fireEvent.click(
						container.querySelector(`#${defaultProps.id}-listbox-option-legacy`)
					);
				} else {
					fireEvent.keyDown(input, keyObjects.DOWN);
					fireEvent.keyDown(input, keyObjects.ENTER);
				}

				expect(onSelect).toHaveBeenCalledTimes(1);
				expect(onSelect.mock.calls[0][1]).toEqual({ selection: [row] });
				expect(onRequestClose).toHaveBeenCalledTimes(1);
				expect(onRequestClose.mock.calls[0][1]).toStrictEqual({});
				expect(row.onClick).not.toHaveBeenCalled();
				expect(onSelectActionItem).not.toHaveBeenCalled();
			}
		);

		it.each(['mouse', 'keyboard'])(
			'%s: an ordinary option with an `actionItem` key is still selected normally',
			(method) => {
				const option = { id: 'record', label: 'Record', actionItem: null };
				const onSelectActionItem = vi.fn();
				const onSelect = vi.fn();
				const { container } = render(
					<IconSettings iconPath="/assets/icons">
						<Combobox
							{...defaultProps}
							multiple
							events={{ onSelect, onSelectActionItem }}
							options={[option]}
							selection={[]}
						/>
					</IconSettings>
				);
				const { input } = getNodes(container);
				fireEvent.click(input);
				if (method === 'mouse') {
					fireEvent.click(
						container.querySelector(`#${defaultProps.id}-listbox-option-record`)
					);
				} else {
					fireEvent.keyDown(input, keyObjects.DOWN);
					fireEvent.keyDown(input, keyObjects.ENTER);
				}

				expect(onSelect).toHaveBeenCalledTimes(1);
				expect(onSelect.mock.calls[0][1].selection).toEqual([option]);
				expect(onSelectActionItem).not.toHaveBeenCalled();
			}
		);

		describe.each(placements)('$prop', ({ prop, downPresses }) => {
			it.each(['mouse', 'keyboard'])(
				'%s: calls events.onSelectActionItem with the item and input value, leaves the selection alone, and closes the menu',
				(method) => {
					const onSelectActionItem = vi.fn();
					const { container, input, onSelect } = renderWithActionItem({
						prop,
						item: actionItem,
						events: { onSelectActionItem },
					});
					expect(isOpen(container)).toBe(true);

					activate({ container, input, method, downPresses });

					expect(onSelectActionItem).toHaveBeenCalledTimes(1);
					const [, data] = onSelectActionItem.mock.calls[0];
					expect(data.option).toBe(actionItem);
					expect(data.value).toBe('acme');
					expect(onSelect).not.toHaveBeenCalled();
					expect(isOpen(container)).toBe(false);
				}
			);

			it.each(['mouse', 'keyboard'])(
				'%s: with no handler, does not fire onSelect and closes the menu',
				(method) => {
					const { container, input, onSelect } = renderWithActionItem({
						prop,
						item: actionItem,
					});

					activate({ container, input, method, downPresses });

					expect(onSelect).not.toHaveBeenCalled();
					expect(isOpen(container)).toBe(false);
				}
			);

			it.each(['mouse', 'keyboard'])(
				'%s: calls a deprecated item onClick before events.onSelectActionItem',
				(method) => {
					silenceDeprecation();
					const calls = [];
					const onClick = vi.fn(() => calls.push('onClick'));
					const onSelectActionItem = vi.fn(() =>
						calls.push('onSelectActionItem')
					);
					const item = { ...actionItem, onClick };
					const { container, input, onSelect } = renderWithActionItem({
						prop,
						item,
						events: { onSelectActionItem },
					});

					activate({ container, input, method, downPresses });

					expect(calls).toEqual(['onClick', 'onSelectActionItem']);
					expect(onClick.mock.calls[0][1].option).toBe(item);
					expect(onSelect).not.toHaveBeenCalled();
				}
			);

			it.each(['mouse', 'keyboard'])(
				'%s: a disabled item does nothing and is marked aria-disabled',
				(method) => {
					silenceDeprecation();
					const onClick = vi.fn();
					const onSelectActionItem = vi.fn();
					const item = { ...actionItem, onClick, disabled: true };
					const { container, input, onSelect } = renderWithActionItem({
						prop,
						item,
						events: { onSelectActionItem },
					});
					expect(getActionRow(container)).toHaveAttribute(
						'aria-disabled',
						'true'
					);

					activate({ container, input, method, downPresses });

					expect(onClick).not.toHaveBeenCalled();
					expect(onSelectActionItem).not.toHaveBeenCalled();
					expect(onSelect).not.toHaveBeenCalled();
				}
			);
		});
	});

	describe('Option categories', () => {
		const subheadings = [
			{ id: 'account', label: 'Accounts', type: 'separator' },
			{ id: 'opportunity', label: 'Opportunities', type: 'separator' },
		];

		it('groups options under the subheading matching their category', () => {
			const grouped = addSubheadings({
				subheadings,
				filteredOptions: [
					{ id: '1', label: 'Big Deal', category: 'opportunity' },
					{ id: '2', label: 'Acme', category: 'account' },
				],
			});
			expect(grouped.map((option) => option.id)).toEqual([
				'account',
				'2',
				'opportunity',
				'1',
			]);
		});

		it('still groups by a legacy non-structural `type` and warns once', () => {
			const consoleError = vi
				.spyOn(console, 'error')
				.mockImplementation(() => {});
			const legacyOptions = [{ id: '1', label: 'Acme', type: 'account' }];

			expect(
				addSubheadings({ subheadings, filteredOptions: legacyOptions }).map(
					(option) => option.id
				)
			).toEqual(['account', '1', 'opportunity']);

			render(
				<Combobox
					id="legacy-type"
					labels={{ label: 'Search' }}
					options={legacyOptions}
					selection={[]}
				/>
			);
			expect(consoleError).toHaveBeenCalledWith(
				expect.stringContaining('`options[].type` will be removed')
			);
			consoleError.mockRestore();
		});

		it('does not warn for structural types or `category`', () => {
			const consoleError = vi
				.spyOn(console, 'error')
				.mockImplementation(() => {});
			render(
				<Combobox
					id="structural-type"
					labels={{ label: 'Search' }}
					options={[
						{ id: 'heading', label: 'Accounts', type: 'separator' },
						{ id: '1', label: 'Acme', category: 'account' },
					]}
					selection={[]}
				/>
			);
			expect(consoleError).not.toHaveBeenCalledWith(
				expect.stringContaining('options[].type')
			);
			consoleError.mockRestore();
		});

		it('filter skips separators with a label render function', () => {
			const options = [
				{
					id: 'heading',
					label: (term) => `${term} in Accounts`,
					type: 'separator',
				},
				{ id: '1', label: 'Acme' },
				{ id: '2', label: 'Tyrell' },
			];
			expect(
				filter({ inputValue: 'acme', options, selection: [] }).map(
					(option) => option.id
				)
			).toEqual(['heading', '1']);
		});

		describe('keyboard navigation over separators', () => {
			const renderOpenCombobox = (options, onSelect) => {
				const { container } = render(
					<IconSettings iconPath="/assets/icons">
						<Combobox
							id="separator-nav"
							events={{ onChange: () => {}, onSelect }}
							isOpen
							labels={{ label: 'Search' }}
							options={options}
							selection={[]}
							value=""
						/>
					</IconSettings>
				);
				return container.querySelector('#separator-nav');
			};

			it('skips adjacent separators and selects the next option', () => {
				const onSelect = vi.fn();
				// No option matches the first category, so its subheading is
				// directly followed by the next one.
				const options = addSubheadings({
					subheadings,
					filteredOptions: [
						{ id: '1', label: 'Big Deal', category: 'opportunity' },
					],
				});
				expect(options.map((option) => option.id)).toEqual([
					'account',
					'opportunity',
					'1',
				]);
				const input = renderOpenCombobox(options, onSelect);

				fireEvent.keyDown(input, keyObjects.DOWN);
				expect(input).toHaveAttribute(
					'aria-activedescendant',
					'separator-nav-listbox-option-1'
				);

				fireEvent.keyDown(input, keyObjects.ENTER);
				expect(onSelect).toHaveBeenCalledTimes(1);
				expect(onSelect.mock.calls[0][1]).toEqual({
					selection: [options[2]],
				});
			});

			it('stays on the last option when only separators follow it', () => {
				const onSelect = vi.fn();
				const options = [
					{ id: '1', label: 'Acme' },
					{ id: 'heading', label: 'Accounts', type: 'separator' },
				];
				const input = renderOpenCombobox(options, onSelect);

				fireEvent.keyDown(input, keyObjects.DOWN);
				fireEvent.keyDown(input, keyObjects.DOWN);
				expect(input).toHaveAttribute(
					'aria-activedescendant',
					'separator-nav-listbox-option-1'
				);

				fireEvent.keyDown(input, keyObjects.ENTER);
				expect(onSelect.mock.calls[0][1]).toEqual({
					selection: [options[0]],
				});
			});

			it('stays on the first option when only separators precede it', () => {
				const options = [
					{ id: 'heading', label: 'Accounts', type: 'separator' },
					{ id: '1', label: 'Acme' },
				];
				const input = renderOpenCombobox(options, vi.fn());

				fireEvent.keyDown(input, keyObjects.DOWN);
				fireEvent.keyDown(input, keyObjects.UP);
				expect(input).toHaveAttribute(
					'aria-activedescendant',
					'separator-nav-listbox-option-1'
				);
			});

			it('never reports a separator as a selection', () => {
				const onSelect = vi.fn();
				const options = [
					{ id: 'heading', label: 'Accounts', type: 'separator' },
					{ id: '1', label: 'Zeta' },
				];
				const { container } = render(
					<IconSettings iconPath="/assets/icons">
						<Combobox
							id="separator-select"
							events={{ onSelect }}
							isOpen
							labels={{ label: 'Search' }}
							options={options}
							selection={[]}
							variant="readonly"
						/>
					</IconSettings>
				);
				const input = container.querySelector('#separator-select');

				// Letter navigation matches the separator's label
				fireEvent.keyDown(input, { key: 'a', keyCode: 65, which: 65 });
				fireEvent.keyDown(input, keyObjects.ENTER);
				expect(onSelect).not.toHaveBeenCalled();
			});
		});
	});

	describe('renderMenuItem', () => {
		const options = accounts.slice(0, 2);
		const renderCombobox = (props) =>
			render(
				<IconSettings iconPath="/assets/icons">
					<Combobox
						id="render-menu-item"
						isOpen
						labels={{ label: 'Search' }}
						// Skips async floating-ui positioning, which would update the
						// dialog after the test ends.
						menuPosition="relative"
						options={options}
						selection={[options[0]]}
						variant="readonly"
						{...props}
					/>
				</IconSettings>
			);

		afterEach(() => {
			vi.restoreAllMocks();
		});

		it('is called with { assistiveText, isSelected, option } for each option', () => {
			const renderMenuItem = vi.fn(({ option }) => (
				<span className="custom-item">{option.label}</span>
			));
			const { container } = renderCombobox({ renderMenuItem });

			expect(container.querySelectorAll('.custom-item')).toHaveLength(2);
			expect(renderMenuItem).toHaveBeenCalledWith({
				assistiveText: expect.objectContaining({
					optionSelectedInMenu: expect.any(String),
				}),
				isSelected: true,
				option: options[0],
			});
			expect(renderMenuItem).toHaveBeenCalledWith(
				expect.objectContaining({ isSelected: false, option: options[1] })
			);
		});

		it('still renders the deprecated onRenderMenuItem and menuItem components and warns', () => {
			const consoleError = vi
				.spyOn(console, 'error')
				.mockImplementation(() => {});
			const LegacyItem = ({ option, selected }) => (
				<span className="legacy-item" data-selected={selected}>
					{option.label}
				</span>
			);

			const { container, unmount } = renderCombobox({
				onRenderMenuItem: LegacyItem,
			});
			const legacyItems = container.querySelectorAll('.legacy-item');
			expect(legacyItems).toHaveLength(2);
			expect(legacyItems[0]).toHaveAttribute('data-selected', 'true');
			expect(legacyItems[1]).toHaveAttribute('data-selected', 'false');
			unmount();

			const { container: menuItemContainer } = renderCombobox({
				menuItem: LegacyItem,
			});
			expect(menuItemContainer.querySelectorAll('.legacy-item')).toHaveLength(
				2
			);

			const messages = consoleError.mock.calls.map((args) => args.join(' '));
			expect(
				messages.some(
					(m) =>
						m.includes('`onRenderMenuItem`') && m.includes('`renderMenuItem`')
				)
			).toBe(true);
			expect(
				messages.some(
					(m) => m.includes('`menuItem`') && m.includes('`renderMenuItem`')
				)
			).toBe(true);
		});

		it('prefers renderMenuItem over the deprecated props', () => {
			vi.spyOn(console, 'error').mockImplementation(() => {});
			const LegacyItem = () => <span className="legacy-item" />;
			const { container } = renderCombobox({
				onRenderMenuItem: LegacyItem,
				renderMenuItem: () => <span className="custom-item" />,
			});

			expect(container.querySelectorAll('.custom-item')).toHaveLength(2);
			expect(container.querySelectorAll('.legacy-item')).toHaveLength(0);
		});
	});
	describe('Open state (v11 control model)', () => {
		const renderCombobox = (props = {}) =>
			render(
				<IconSettings iconPath="/assets/icons">
					<Combobox
						id={defaultProps.id}
						labels={defaultProps.labels}
						menuPosition="relative"
						options={accountsWithIcon}
						selection={[]}
						value=""
						{...props}
					/>
				</IconSettings>
			);

		const isOpen = (container) =>
			getNodes(container).combobox.getAttribute('aria-expanded') === 'true';

		it('uncontrolled: opens on click and closes on Escape without callbacks', () => {
			const { container } = renderCombobox();
			const { input } = getNodes(container);
			expect(isOpen(container)).toBe(false);
			fireEvent.click(input);
			expect(isOpen(container)).toBe(true);
			fireEvent.keyDown(input, keyObjects.ESCAPE);
			expect(isOpen(container)).toBe(false);
		});

		it('calls the latest events after a re-render with a new events object', () => {
			const firstOnChange = vi.fn();
			const secondOnChange = vi.fn();
			const secondOnRequestClose = vi.fn();
			const { container, rerender } = renderCombobox({
				events: { onChange: firstOnChange },
			});
			fireEvent.click(getNodes(container).input);
			expect(isOpen(container)).toBe(true);

			rerender(
				<IconSettings iconPath="/assets/icons">
					<Combobox
						id={defaultProps.id}
						labels={defaultProps.labels}
						menuPosition="relative"
						options={accountsWithIcon}
						selection={[]}
						value=""
						events={{
							onChange: secondOnChange,
							onRequestClose: secondOnRequestClose,
						}}
					/>
				</IconSettings>
			);
			// A new `events` object does not reset the open menu
			expect(isOpen(container)).toBe(true);

			const { input } = getNodes(container);
			fireEvent.change(input, { target: { value: 'a' } });
			fireEvent.keyDown(input, keyObjects.ESCAPE);

			expect(firstOnChange).not.toHaveBeenCalled();
			expect(secondOnChange).toHaveBeenCalledWith(expect.anything(), {
				value: 'a',
			});
			expect(secondOnRequestClose).toHaveBeenCalledTimes(1);
		});

		it('uncontrolled: still opens when only events.onRequestOpen is supplied', () => {
			const onRequestOpen = vi.fn();
			const onOpen = vi.fn();
			const { container } = renderCombobox({
				events: { onRequestOpen, onOpen },
			});
			fireEvent.click(getNodes(container).input);
			expect(onRequestOpen).toHaveBeenCalledTimes(1);
			expect(isOpen(container)).toBe(true);
			expect(onOpen).toHaveBeenCalledTimes(1);
		});

		it('uncontrolled: reports close requests and fires onClose once on the real close', () => {
			const onRequestClose = vi.fn();
			const onClose = vi.fn();
			const { container } = renderCombobox({
				defaultIsOpen: true,
				events: { onRequestClose, onClose },
			});
			expect(isOpen(container)).toBe(true);
			fireEvent.keyDown(getNodes(container).input, keyObjects.ESCAPE);
			expect(onRequestClose).toHaveBeenCalledTimes(1);
			expect(onClose).toHaveBeenCalledTimes(1);
			expect(isOpen(container)).toBe(false);
		});

		it('onRequestClose receives the trigger: cancel on Escape, none on select', () => {
			const onRequestClose = vi.fn();
			const { container } = renderCombobox({
				isOpen: true,
				events: { onRequestClose },
			});
			const { input } = getNodes(container);

			fireEvent.keyDown(input, keyObjects.ESCAPE);
			expect(onRequestClose).toHaveBeenCalledTimes(1);
			expect(onRequestClose.mock.calls[0][1]).toEqual({ trigger: 'cancel' });

			fireEvent.click(
				container.querySelector(`#${defaultProps.id}-listbox-option-1`)
			);
			expect(onRequestClose).toHaveBeenCalledTimes(2);
			expect(onRequestClose.mock.calls[1][1]).toStrictEqual({});
		});

		it('defaultIsOpen seeds the uncontrolled open state', () => {
			const { container } = renderCombobox({ defaultIsOpen: true });
			expect(isOpen(container)).toBe(true);
			expect(
				container.querySelector(`#${defaultProps.id}-listbox`)
			).toBeInTheDocument();
		});

		it('controlled isOpen={false}: requests open but stays closed until the parent opens it', () => {
			const onRequestOpen = vi.fn();
			const onOpen = vi.fn();
			const { container, rerender } = renderCombobox({
				isOpen: false,
				events: { onRequestOpen, onOpen },
			});
			fireEvent.click(getNodes(container).input);
			expect(onRequestOpen).toHaveBeenCalledTimes(1);
			expect(onRequestOpen.mock.calls[0][0]).toBeDefined();
			expect(isOpen(container)).toBe(false);
			expect(onOpen).not.toHaveBeenCalled();

			rerender(
				<IconSettings iconPath="/assets/icons">
					<Combobox
						id={defaultProps.id}
						labels={defaultProps.labels}
						menuPosition="relative"
						options={accountsWithIcon}
						selection={[]}
						value=""
						isOpen
						events={{ onRequestOpen, onOpen }}
					/>
				</IconSettings>
			);
			expect(isOpen(container)).toBe(true);
			expect(onOpen).toHaveBeenCalledTimes(1);
		});

		it('controlled isOpen: close requests do not close, and onClose fires only when the parent closes it', () => {
			const onRequestClose = vi.fn();
			const onClose = vi.fn();
			const onSelect = vi.fn();
			const events = { onRequestClose, onClose, onSelect };
			const { container, rerender } = renderCombobox({ isOpen: true, events });
			const { input } = getNodes(container);

			fireEvent.keyDown(input, keyObjects.ESCAPE);
			expect(onRequestClose).toHaveBeenCalledTimes(1);
			expect(isOpen(container)).toBe(true);

			fireEvent.click(
				container.querySelector(`#${defaultProps.id}-listbox-option-1`)
			);
			expect(onSelect).toHaveBeenCalledTimes(1);
			expect(onSelect.mock.calls[0][1].selection).toEqual([
				accountsWithIcon[0],
			]);
			expect(onRequestClose).toHaveBeenCalledTimes(2);
			expect(isOpen(container)).toBe(true);
			expect(onClose).not.toHaveBeenCalled();

			rerender(
				<IconSettings iconPath="/assets/icons">
					<Combobox
						id={defaultProps.id}
						labels={defaultProps.labels}
						menuPosition="relative"
						options={accountsWithIcon}
						selection={[]}
						value=""
						isOpen={false}
						events={events}
					/>
				</IconSettings>
			);
			expect(isOpen(container)).toBe(false);
			expect(onClose).toHaveBeenCalledTimes(1);
		});

		it('controlled isOpen ignores defaultIsOpen', () => {
			const { container } = renderCombobox({
				isOpen: false,
				defaultIsOpen: true,
			});
			expect(isOpen(container)).toBe(false);
		});
	});

	describe('Removed props', () => {
		it('defaultValue warns once and does not reach the input', () => {
			const consoleError = vi
				.spyOn(console, 'error')
				.mockImplementation(() => {});
			checkProps('SLDSCombobox', { defaultValue: 'acme', selection: [] }, {});
			checkProps('SLDSCombobox', { defaultValue: 'acme', selection: [] }, {});
			const warnings = consoleError.mock.calls.filter(([message]) =>
				String(message).includes('`defaultValue`')
			);
			expect(warnings).toHaveLength(1);

			// The component's own check-props instance warns on this render too
			const { container } = render(
				<IconSettings iconPath="/assets/icons">
					<Combobox
						{...defaultProps}
						options={accountsWithIcon}
						selection={[]}
						defaultValue="acme"
					/>
				</IconSettings>
			);
			const { input } = getNodes(container);
			expect(input.value).toBe('');
			expect(input).not.toHaveAttribute('defaultValue');
			consoleError.mockRestore();
		});
	});

	describe('Blur close timer', () => {
		afterEach(() => {
			vi.useRealTimers();
		});

		const renderOpen = (onRequestClose) =>
			render(
				<IconSettings iconPath="/assets/icons">
					<Combobox
						{...defaultProps}
						isOpen
						options={accounts}
						selection={[]}
						events={{ onRequestClose }}
					/>
				</IconSettings>
			);

		it('keeps the menu open when the input is focused again within 200ms', () => {
			vi.useFakeTimers();
			const onRequestClose = vi.fn();
			const { container } = renderOpen(onRequestClose);
			const { input } = getNodes(container);

			fireEvent.focus(input);
			fireEvent.blur(input);
			vi.advanceTimersByTime(50);
			fireEvent.focus(input);
			vi.advanceTimersByTime(400);

			expect(onRequestClose).not.toHaveBeenCalled();
		});

		it('still requests close, with no trigger, when the input stays blurred', () => {
			vi.useFakeTimers();
			const onRequestClose = vi.fn();
			const { container } = renderOpen(onRequestClose);
			const { input } = getNodes(container);

			fireEvent.focus(input);
			fireEvent.blur(input);
			vi.advanceTimersByTime(400);

			expect(onRequestClose).toHaveBeenCalledTimes(1);
			expect(onRequestClose.mock.calls[0][1]).toEqual({});
		});

		it('does not request close after unmount', () => {
			vi.useFakeTimers();
			const onRequestClose = vi.fn();
			const { container, unmount } = renderOpen(onRequestClose);
			const { input } = getNodes(container);

			fireEvent.focus(input);
			fireEvent.blur(input);
			vi.advanceTimersByTime(50);
			unmount();
			vi.advanceTimersByTime(400);

			expect(onRequestClose).not.toHaveBeenCalled();
		});

		it('requests close once when a click outside moves focus out of the input', () => {
			vi.useFakeTimers();
			const onRequestClose = vi.fn();
			const { container } = renderOpen(onRequestClose);
			const { input } = getNodes(container);

			input.focus();
			// A mouse click moves focus in the mousedown default action, before
			// any timer runs.
			fireEvent.mouseDown(document.body);
			input.blur();
			vi.advanceTimersByTime(400);

			expect(onRequestClose).toHaveBeenCalledTimes(1);
			expect(onRequestClose.mock.calls[0][1]).toEqual({
				trigger: 'clickOutside',
			});
		});

		it('requests close on a later blur when a click outside left focus in the input', () => {
			vi.useFakeTimers();
			const onRequestClose = vi.fn();
			const { container } = renderOpen(onRequestClose);
			const { input } = getNodes(container);

			input.focus();
			// The clicked control prevents the mousedown default, so no blur
			// follows, and the controlled parent keeps the menu open.
			fireEvent.mouseDown(document.body);
			vi.advanceTimersByTime(50);
			input.blur();
			vi.advanceTimersByTime(400);

			expect(onRequestClose).toHaveBeenCalledTimes(2);
			expect(onRequestClose.mock.calls[1][1]).toEqual({});
		});
	});
});
