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

const columns: SimpleDataTableColumnDef<Opportunity>[] = [
	{ label: 'Opportunity Name', property: 'opportunityName', width: '6em' },
	{ label: 'Account Name', property: 'accountName', width: '5em' },
	{ label: 'Close Date', property: 'closeDate', width: '5em' },
	{ label: 'Stage', property: 'stage', width: '5em' },
	{ label: 'Confidence', property: 'confidence', width: '5em' },
	{ label: 'Amount', property: 'amount', width: '5em' },
	{ label: 'Contact', property: 'contact', width: '6em' },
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

export default function SimpleDataTableBasicFixedLayout() {
	return (
		<div style={{ overflow: 'auto' }}>
			<SimpleDataTable
				columns={columns}
				items={items}
				id="SimpleDataTableExample-1-default"
				fixedLayout
			/>
		</div>
	);
}
