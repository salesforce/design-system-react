import { useState, type SyntheticEvent } from 'react';
import {
	MenuDropdown,
	SimpleDataTable,
	SimpleDataTableInteractiveLink,
	type MenuDropdownOption,
	type SimpleDataTableSortData,
} from '@salesforce/design-system-react';

// `dropdown` customizes the row menu. Its props override the row's, so pass
// it the same options.
const rowActionOptions: MenuDropdownOption[] = [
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
];

type Opportunity = {
	id: string;
	opportunityName: string;
	accountName: string;
	closeDate: string;
	stage: string;
	confidence: string;
	amount: string;
	contact: string;
};

// `SimpleDataTableInteractiveLink` joins the table's keyboard navigation.
const renderLink = (text: string) => (
	<SimpleDataTableInteractiveLink>{text}</SimpleDataTableInteractiveLink>
);

export default function SimpleDataTableAdvanced() {
	const [sortColumn, setSortColumn] =
		useState<keyof Opportunity>('opportunityName');
	const [sortColumnDirection, setSortColumnDirection] = useState<
		Partial<Record<keyof Opportunity, 'asc' | 'desc'>>
	>({
		opportunityName: 'asc',
	});
	const [items, setItems] = useState<Opportunity[]>([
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
	const [selection, setSelection] = useState<Opportunity[]>([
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
		{ property, sortDirection }: SimpleDataTableSortData<Opportunity>
	) => {
		setSortColumn(property);
		setSortColumnDirection({ [property]: sortDirection });

		// needs to work in both directions
		setItems(
			[...items].sort((a, b) => {
				const left = a[property];
				const right = b[property];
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
				columns={[
					{
						isSorted: sortColumn === 'opportunityName',
						label: 'Name',
						primaryColumn: true,
						property: 'opportunityName',
						renderCell: (item) => renderLink(item.opportunityName),
						sortable: true,
						sortDirection: sortColumnDirection.opportunityName,
						width: '10rem',
					},
					{ label: 'Account Name', property: 'accountName', width: '8rem' },
					{
						sortable: true,
						isDefaultSortDescending: true,
						label: 'Close Date',
						property: 'closeDate',
					},
					{ label: 'Stage', property: 'stage' },
					{
						isSorted: sortColumn === 'confidence',
						label: 'Confidence',
						property: 'confidence',
						sortable: true,
						sortDirection: sortColumnDirection.confidence,
					},
					{ label: 'Amount', property: 'amount' },
					{
						label: 'Contact',
						property: 'contact',
						renderCell: (item) => renderLink(item.contact),
					},
				]}
				rowActions={{
					options: rowActionOptions,
					dropdown: <MenuDropdown length="7" options={rowActionOptions} />,
				}}
			/>
		</div>
	);
}
