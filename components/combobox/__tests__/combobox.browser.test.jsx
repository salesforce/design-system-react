import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';

import Combobox from '../';
import Popover from '../../popover';
import IconSettings from '../../icon-settings';
import { expectNoAxeViolations, notActEnvironment } from '../../__tests__/axe';

const options = [
	{ id: '1', label: 'Acme', subTitle: 'Account • San Francisco' },
	{ id: '2', label: 'Salesforce.com, Inc.', subTitle: 'Account • Boston' },
	{ id: '3', label: "Paddy's Pub", disabled: true },
];

const renderCombobox = (props) =>
	render(
		<IconSettings iconPath="/assets/icons">
			<Combobox
				id="combobox"
				labels={{ label: 'Accounts', placeholder: 'Search accounts' }}
				options={options}
				selection={[]}
				{...props}
			/>
		</IconSettings>
	);

// axe on the open combobox, with real SLDS CSS. A closed combobox is
// `aria-expanded="false"`, which axe exempts from `aria-controls`.
describe('Combobox accessibility (browser)', () => {
	notActEnvironment();

	it.each([
		['base', {}],
		['base multiple', { multiple: true, selection: [options[0]] }],
		['inline-listbox', { variant: 'inline-listbox' }],
		['readonly', { variant: 'readonly' }],
		[
			'readonly multiple',
			{ variant: 'readonly', multiple: true, selection: [options[0]] },
		],
		[
			'popover',
			{
				variant: 'popover',
				popover: <Popover body={<p>Filters</p>} />,
				assistiveText: { popoverLabel: 'Filters' },
			},
		],
	])('%s: has no axe violations while open', async (name, props) => {
		renderCombobox({ ...props, isOpen: true });
		expect(document.querySelector('[role="combobox"]')).toHaveAttribute(
			'aria-expanded',
			'true'
		);
		await expectNoAxeViolations();
	});
});

describe('Combobox click outside (browser)', () => {
	notActEnvironment();

	const renderWithOutside = (props) =>
		render(
			<div>
				<p>Outside text</p>
				<IconSettings iconPath="/assets/icons">
					<Combobox
						id="combobox"
						labels={{ label: 'Accounts', placeholder: 'Search accounts' }}
						options={options}
						selection={[]}
						{...props}
					/>
				</IconSettings>
			</div>
		);

	it.each([
		['base', {}],
		['inline-listbox', { variant: 'inline-listbox' }],
		['readonly', { variant: 'readonly' }],
	])(
		'%s: a click outside requests close once when the input has no focus',
		async (name, props) => {
			const onRequestClose = vi.fn();
			const { getByText, getByRole } = renderWithOutside({
				...props,
				isOpen: true,
				events: { onRequestClose },
			});
			expect(getByRole('combobox')).not.toHaveFocus();

			await userEvent.click(getByText('Outside text'));
			await new Promise((resolve) => setTimeout(resolve, 400));

			expect(onRequestClose).toHaveBeenCalledTimes(1);
			expect(onRequestClose.mock.calls[0][1]).toEqual({
				trigger: 'clickOutside',
			});
		}
	);

	it('requests close once, not twice, when the focused input is left', async () => {
		const onRequestClose = vi.fn();
		const { getByText, getByRole } = renderWithOutside({
			isOpen: true,
			events: { onRequestClose },
		});
		getByRole('combobox').focus();

		await userEvent.click(getByText('Outside text'));
		await new Promise((resolve) => setTimeout(resolve, 400));

		expect(onRequestClose).toHaveBeenCalledTimes(1);
		expect(onRequestClose.mock.calls[0][1]).toEqual({
			trigger: 'clickOutside',
		});
	});

	it('does not request close for a click inside the combobox', async () => {
		const onRequestClose = vi.fn();
		const { getByRole } = renderWithOutside({
			isOpen: true,
			events: { onRequestClose },
		});

		await userEvent.click(getByRole('combobox'));
		await new Promise((resolve) => setTimeout(resolve, 400));

		expect(onRequestClose).not.toHaveBeenCalled();
	});
});
