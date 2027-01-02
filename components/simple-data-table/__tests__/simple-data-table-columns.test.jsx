import { StrictMode } from 'react';
import { render, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';

import Dropdown from '../../menu-dropdown';
import SimpleDataTable from '../../simple-data-table';
import IconSettings from '../../icon-settings';

const items = [
	{ id: 'a1', name: 'Cloudhub', count: 100 },
	{ id: 'b2', name: 'IoT', count: 200 },
];

const nameColumn = { label: 'Name', property: 'name' };
const countColumn = { label: 'Count', property: 'count' };

const renderTable = (props) =>
	render(
		<IconSettings iconPath="/assets/icons">
			<SimpleDataTable
				id="columns-table"
				items={items}
				columns={[nameColumn]}
				onRowChange={() => {}}
				{...props}
			/>
		</IconSettings>
	);

describe('SimpleDataTable columns', () => {
	it('renders a column renderCell as its cell content', () => {
		const { container } = renderTable({
			columns: [
				{
					...nameColumn,
					renderCell: (item) => (
						<span className="custom-cell">{`${item.name}!`}</span>
					),
				},
			],
		});
		expect(
			Array.from(container.querySelectorAll('.custom-cell')).map(
				(cell) => cell.textContent
			)
		).toEqual(['Cloudhub!', 'IoT!']);
	});

	it('passes the cell id to renderCell', () => {
		const ids = [];
		renderTable({
			columns: [
				{
					...nameColumn,
					renderCell: (item, { id }) => {
						ids.push(id);
						return item.name;
					},
				},
			],
		});
		expect(ids.length).toBeGreaterThan(0);
		ids.forEach((id) => expect(id).toEqual(expect.any(String)));
		expect(new Set(ids).size).toBe(items.length);
	});

	it('keeps keyboard navigation inside the row of every column', () => {
		const { container } = renderTable({
			fixedLayout: true,
			keyboardNavigation: true,
			selectRows: true,
			selection: [],
			columns: [nameColumn, countColumn],
		});
		const firstRowCells = () =>
			Array.from(container.querySelectorAll('tbody tr:first-child td'));

		for (let i = 0; i < 5; i += 1) {
			fireEvent.keyDown(container.querySelector('tbody td[tabindex="0"]'), {
				key: 'ArrowRight',
			});
		}
		const cells = firstRowCells();
		expect(cells[cells.length - 1]).toHaveAttribute('tabindex', '0');
	});

	it('counts the row actions cell in keyboard navigation', () => {
		const { container } = renderTable({
			fixedLayout: true,
			keyboardNavigation: true,
			columns: [nameColumn],
			rowActions: { options: [{ id: 0, label: 'Add', value: '1' }] },
		});

		for (let i = 0; i < 5; i += 1) {
			fireEvent.keyDown(container.querySelector('tbody td[tabindex="0"]'), {
				key: 'ArrowRight',
			});
		}
		const cells = container.querySelectorAll('tbody tr:first-child td');
		expect(cells[cells.length - 1]).toHaveAttribute('tabindex', '0');
		expect(cells[cells.length - 1]).toHaveAttribute('data-label', 'Actions');
	});

	it("keeps a row actions dropdown's own menuPosition in a fixed-header table", () => {
		const { container } = renderTable({
			fixedHeader: true,
			rowActions: {
				options: [{ id: 0, label: 'Add to Group', value: '1' }],
				onAction: () => {},
				dropdown: <Dropdown menuPosition="relative" />,
			},
		});
		fireEvent.click(
			container.querySelector('tbody td[data-label="Actions"] button')
		);
		expect(
			container.querySelector('tbody td[data-label="Actions"] .slds-dropdown')
		).toBeInTheDocument();
	});

	it('re-renders with an unchanged rowActions dropdown element without overflowing the stack', () => {
		// A generic deep compare of React elements follows the circular dev-mode
		// `_owner` and overflows the stack when a parent re-renders the table.
		const Parent = ({ tick }) => (
			<IconSettings iconPath="/assets/icons">
				<span data-tick={tick} />
				<SimpleDataTable
					id="memo-table"
					items={items}
					columns={[nameColumn]}
					fixedHeader
					rowActions={{
						options: [{ id: 0, label: 'Add to Group', value: '1' }],
						dropdown: <Dropdown length="5" />,
					}}
				/>
			</IconSettings>
		);
		const { container, rerender } = render(
			<StrictMode>
				<Parent tick={1} />
			</StrictMode>
		);
		expect(() =>
			rerender(
				<StrictMode>
					<Parent tick={2} />
				</StrictMode>
			)
		).not.toThrow();
		expect(
			container.querySelectorAll('tbody td[data-label="Actions"] button')
		).toHaveLength(items.length);
	});
});
