import {
	SimpleDataTable,
	type SimpleDataTableColumnDef,
} from '@salesforce/design-system-react';

// The row type. The table infers it from `items` and checks each column's
// `property` against its keys.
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

// A cell that links to the record.
const renderLink = (text: string) => (
	<a
		href="#record"
		onClick={(event) => {
			event.preventDefault();
		}}
	>
		{text}
	</a>
);

const columns: SimpleDataTableColumnDef<Opportunity>[] = [
	{
		label: 'Opportunity Name',
		property: 'opportunityName',
		renderCell: (item) => renderLink(item.opportunityName),
	},
	{ label: 'Account Name', property: 'accountName' },
	{ label: 'Close Date', property: 'closeDate' },
	{ label: 'Stage', property: 'stage' },
	{ label: 'Confidence', property: 'confidence' },
	{ label: 'Amount', property: 'amount' },
	{
		label: 'Contact',
		property: 'contact',
		renderCell: (item) => renderLink(item.contact),
	},
];

const items: Opportunity[] = [
	{
		id: '8IKZHZZV80',
		opportunityName: 'Cloudhub',
		accountName: 'Cloudhub',
		closeDate: '4/14/2015',
		stage: 'Prospecting',
		confidence: '20%',
		amount: '$25k',
		contact: 'jrogers@cloudhub.com',
	},
	{
		id: '5GJOOOPWU7',
		opportunityName: 'Cloudhub + Anypoint Connectors',
		accountName: 'Cloudhub',
		closeDate: '4/14/2015',
		stage: 'Prospecting',
		confidence: '20%',
		amount: '$25k',
		contact: 'jrogers@cloudhub.com',
	},
	{
		id: '8IKZHZZV81',
		opportunityName: 'Cloudhub',
		accountName: 'Cloudhub',
		closeDate: '4/14/2015',
		stage: 'Prospecting',
		confidence: '20%',
		amount: '$25k',
		contact: 'jrogers@cloudhub.com',
	},
];

export default function SimpleDataTableBasicFluidColumnBordered() {
	return (
		<div style={{ overflow: 'auto' }}>
			<SimpleDataTable
				columns={columns}
				columnBordered
				items={items}
				id="SimpleDataTableExample-columnBordered"
			/>
		</div>
	);
}
