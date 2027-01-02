import {
	SimpleDataTable,
	type SimpleDataTableColumnDef,
} from '@salesforce/design-system-react';

// `classNameRow` adds classes to the row's `tr`.
type Opportunity = {
	id: string;
	opportunityName: string;
	accountName: string;
	closeDate: string;
	stage: string;
	confidence: string;
	amount: string;
	contact: string;
	classNameRow: string;
};

const columns: SimpleDataTableColumnDef<Opportunity>[] = [
	{ label: 'Opportunity Name', property: 'opportunityName' },
	{ label: 'Account Name', property: 'accountName' },
	{ label: 'Close Date', property: 'closeDate' },
	{ label: 'Stage', property: 'stage' },
	{ label: 'Confidence', property: 'confidence' },
	{ label: 'Amount', property: 'amount' },
	{ label: 'Contact', property: 'contact' },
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
		classNameRow: 'slds-text-color_success',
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
		classNameRow: 'slds-text-font_monospace slds-text-heading_medium',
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
		classNameRow: 'slds-is-selected',
	},
];

export default function SimpleDataTableCustomClasses() {
	return (
		<div style={{ overflow: 'auto' }}>
			<SimpleDataTable
				columns={columns}
				items={items}
				id="CustomClasses-Example"
			/>
		</div>
	);
}
