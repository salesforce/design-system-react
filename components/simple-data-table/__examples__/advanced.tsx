import { useState, type SyntheticEvent } from 'react';
import type {
	SimpleDataTableCellProps,
	SimpleDataTableItem,
	SimpleDataTableSortData,
} from '@salesforce/design-system-react/components/simple-data-table/types';
import Dropdown from '@salesforce/design-system-react/components/menu-dropdown';
import SimpleDataTable from '@salesforce/design-system-react/components/simple-data-table';
import SimpleDataTableColumn from '@salesforce/design-system-react/components/simple-data-table/column';
import SimpleDataTableCell from '@salesforce/design-system-react/components/simple-data-table/cell';
import SimpleDataTableInteractiveLink from '@salesforce/design-system-react/components/simple-data-table/interactive-link';
import SimpleDataTableRowActions from '@salesforce/design-system-react/components/simple-data-table/row-actions';

const CustomSimpleDataTableCell = ({
	children,
	...props
}: SimpleDataTableCellProps) => (
	<SimpleDataTableCell
		title={typeof children === 'string' ? children : undefined}
		{...props}
	>
		<SimpleDataTableInteractiveLink>{children}</SimpleDataTableInteractiveLink>
	</SimpleDataTableCell>
);

export default function SimpleDataTableAdvanced() {
	const [sortColumn, setSortColumn] = useState('opportunityName');
	const [sortColumnDirection, setSortColumnDirection] = useState<
		Record<string, 'asc' | 'desc'>
	>({
		opportunityName: 'asc',
	});
	const [items, setItems] = useState<SimpleDataTableItem[]>([
		{
			id: '8IKZHZZV80',
			opportunityName: 'Acme - 1,200 Widgets',
			accountName: 'Acme',
			closeDate: '4/10/15',
			stage: 'Value Proposition',
			confidence: '70%',
			amount: '$25,000,000',
			contact: 'jrogers@acme.com',
		},
		{
			id: '5GJOOOPWU7',
			opportunityName: 'Acme - 200 Widgets',
			accountName: 'Acme',
			closeDate: '1/31/15',
			stage: 'Prospecting',
			confidence: '30%',
			amount: '$5,000,000',
			contact: 'bob@acme.com',
		},
		{
			id: '8IKZHZZV81',
			opportunityName: 'salesforce.com - 1,000 Widgets',
			accountName: 'salesforce.com',
			closeDate: '1/31/15 3:45PM',
			stage: 'Id. Decision Makers',
			confidence: '60%',
			amount: '$25,000',
			contact: 'nathan@salesforce.com',
		},
	]);
	const [selection, setSelection] = useState<SimpleDataTableItem[]>([
		{
			id: '8IKZHZZV81',
			opportunityName: 'salesforce.com - 1,000 Widgets',
			accountName: 'salesforce.com',
			closeDate: '1/31/15 3:45PM',
			stage: 'Id. Decision Makers',
			confidence: '60%',
			amount: '$25,000',
			contact: 'nathan@salesforce.com',
		},
	]);

	const handleSort = (
		event: SyntheticEvent,
		{ property, sortDirection }: SimpleDataTableSortData
	) => {
		setSortColumn(property);
		setSortColumnDirection({ [property]: sortDirection });

		// needs to work in both directions
		setItems(
			[...items].sort((a, b) => {
				const left = String(a[property]);
				const right = String(b[property]);
				let val = 0;

				if (left > right) {
					val = 1;
				}
				if (left < right) {
					val = -1;
				}

				if (sortDirection === 'desc') {
					val *= -1;
				}

				return val;
			})
		);
	};

	return (
		<div>
			<SimpleDataTable
				assistiveText={{
					actionsHeader: 'actions',
					columnSort: 'sort this column',
					columnSortedAscending: 'asc',
					columnSortedDescending: 'desc',
					selectAllRows: 'Select all rows',
					selectRow: 'Select this row',
				}}
				fixedLayout
				keyboardNavigation
				items={items}
				id="SimpleDataTableExample-2"
				onRowChange={(event, data) => setSelection(data.selection)}
				onSort={handleSort}
				selection={selection}
				selectRows="checkbox"
			>
				<SimpleDataTableColumn
					isSorted={sortColumn === 'opportunityName'}
					label="Name"
					primaryColumn
					property="opportunityName"
					sortable
					sortDirection={sortColumnDirection.opportunityName}
					width="10rem"
				>
					<CustomSimpleDataTableCell />
				</SimpleDataTableColumn>
				<SimpleDataTableColumn
					label="Account Name"
					property="accountName"
					width="8rem"
				/>
				<SimpleDataTableColumn
					sortable
					isDefaultSortDescending
					label="Close Date"
					property="closeDate"
				/>
				<SimpleDataTableColumn label="Stage" property="stage" />
				<SimpleDataTableColumn
					isSorted={sortColumn === 'confidence'}
					label="Confidence"
					property="confidence"
					sortable
					sortDirection={sortColumnDirection.confidence}
				/>
				<SimpleDataTableColumn label="Amount" property="amount" />
				<SimpleDataTableColumn label="Contact" property="contact">
					<CustomSimpleDataTableCell />
				</SimpleDataTableColumn>
				<SimpleDataTableRowActions
					options={[
						{
							id: '0',
							label: 'Add to Group',
							value: '1',
						},
						{
							id: '1',
							label: 'Publish',
							value: '2',
						},
						{
							id: '2',
							label: 'Third of Seven',
							value: '3',
						},
						{
							id: '3',
							label: 'Fourth of Seven',
							value: '4',
						},
						{
							id: '4',
							label: 'Fifth of Seven',
							value: '5',
						},
						{
							id: '5',
							label: 'Sixth of Seven',
							value: '6',
						},
						{
							id: '6',
							label: 'Seventh of Seven',
							value: '7',
						},
					]}
					dropdown={<Dropdown length="7" />}
				/>
			</SimpleDataTable>
		</div>
	);
}
