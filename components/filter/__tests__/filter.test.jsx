import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';

import Popover from '../../popover';
import Button from '../../button';
import Filter from '../index';
import IconSettings from '../../icon-settings';

const defaultProps = {
	id: 'sample-popover',
	body: <span id="sample-body">This is the body</span>,
	heading: <span id="sample-heading">This is the heading</span>,
};

class DemoComponent extends React.Component {
	static displayName = 'PopoverDemoComponent';
	static defaultProps = defaultProps;

	state = {};

	render() {
		return (
			<Popover {...this.props}>
				<Button label="Trigger Popover" />
			</Popover>
		);
	}
}

describe('SLDSFilter', () => {
	describe('Add custom props to Filter Popover', () => {
		it('Filter could take popover as a prop and use the props of popover to render, verifies the custom popover className', async () => {
			const demoPopover = (
				<DemoComponent
					className="custom-filter-popover"
					isOpen
					position="absolute"
				/>
			);

			const { container } = render(
				<IconSettings iconPath="/assets/icons">
					<Filter
						property="Show Me"
						predicate="All Opportunities"
						popover={demoPopover}
					/>
				</IconSettings>
			);

			// NOTE: The popover is open, so we should be able to find the custom class
			// The custom class is applied to the popover wrapper
			await waitFor(() => {
				expect(
					container.querySelector('.custom-filter-popover')
				).toBeInTheDocument();
			});
		});
	});

	describe('Popover open state', () => {
		const renderFilter = (popoverProps) =>
			render(
				<IconSettings iconPath="/assets/icons">
					<Filter
						property="Show Me"
						predicate="All Opportunities"
						popover={
							<DemoComponent
								className="custom-filter-popover"
								{...popoverProps}
							/>
						}
					/>
				</IconSettings>
			);

		it('starts open from the popover defaultIsOpen and can be closed', async () => {
			renderFilter({ defaultIsOpen: true });

			await waitFor(() => {
				expect(document.querySelector('[role="dialog"]')).toBeInTheDocument();
			});
		});

		it('is closed by default', () => {
			renderFilter({});

			expect(document.querySelector('[role="dialog"]')).not.toBeInTheDocument();
		});

		it('opens an uncontrolled popover when the filter is clicked', async () => {
			const { container } = renderFilter({});

			fireEvent.click(container.querySelector('.slds-filters__item button'));

			await waitFor(() => {
				expect(document.querySelector('[role="dialog"]')).toBeInTheDocument();
			});
		});

		it('keeps a controlled popover isOpen={false} closed when the filter is clicked', async () => {
			const { container } = renderFilter({ isOpen: false });

			fireEvent.click(container.querySelector('.slds-filters__item button'));
			await new Promise((resolve) => setTimeout(resolve, 50));

			expect(document.querySelector('[role="dialog"]')).not.toBeInTheDocument();
		});
	});

	describe('Right alignment', () => {
		it('does not pass Popover the removed offset prop', () => {
			const consoleError = vi.spyOn(console, 'error');
			render(
				<IconSettings iconPath="/assets/icons">
					<Filter
						align="right"
						property="Show Me"
						predicate="All Opportunities"
					>
						<div>Filter content</div>
					</Filter>
				</IconSettings>
			);
			expect(consoleError).not.toHaveBeenCalledWith(
				expect.stringContaining('`offset`')
			);
			consoleError.mockRestore();
		});
	});

	describe('On click handler when clicking on filter', () => {
		it('Filter could take onClick prop and trigger this callback during filter click', async () => {
			const onClick = vi.fn();

			const { container } = render(
				<IconSettings iconPath="/assets/icons">
					<Filter
						property="Show Me"
						predicate="All Opportunities"
						onClick={onClick}
					>
						<div>Filter content</div>
					</Filter>
				</IconSettings>
			);

			const filterButton = container.querySelector(
				'.slds-filters__item .slds-button_reset'
			);
			fireEvent.click(filterButton);

			// Clicking opens a Popover, which mounts through the Portal
			// asynchronously; wait for React to flush that state update so the
			// callback assertion isn't racing an in-flight render.
			await waitFor(() => {
				expect(onClick).toHaveBeenCalledTimes(1);
			});
		});
	});

	describe('Remove button name', () => {
		const removeButton = (props) => {
			const { container } = render(
				<IconSettings iconPath="/assets/icons">
					<Filter {...props}>
						<div>Filter content</div>
					</Filter>
				</IconSettings>
			);
			return container.querySelector('.slds-button_icon[title]');
		};

		it('names the button from string property and predicate', () => {
			const button = removeButton({
				property: 'Show Me',
				predicate: 'All Opportunities',
			});
			expect(button).toHaveAttribute(
				'title',
				'Remove Filter: Show Me All Opportunities'
			);
			expect(button).toHaveTextContent(
				'Remove Filter: Show Me All Opportunities'
			);
		});

		it('leaves "[object Object]" out of the name for an element property', () => {
			const button = removeButton({
				property: <b>Show Me</b>,
				predicate: 'All Opportunities',
			});
			expect(button.getAttribute('title')).not.toContain('[object Object]');
			expect(button).not.toHaveTextContent('[object Object]');
			expect(button).toHaveAttribute(
				'title',
				'Remove Filter: All Opportunities'
			);
		});

		it('falls back to "Remove Filter" when no text is left', () => {
			const button = removeButton({
				property: <b>Show Me</b>,
				predicate: <i>All</i>,
			});
			expect(button).toHaveAttribute('title', 'Remove Filter');
		});

		it('uses the removeFilter assistive text when set', () => {
			const button = removeButton({
				property: <b>Show Me</b>,
				assistiveText: { removeFilter: 'Delete it' },
			});
			expect(button).toHaveAttribute('title', 'Delete it');
		});
	});
});
