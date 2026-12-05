import type { SimpleDataTableItem } from '@salesforce/design-system-react/components/simple-data-table/types';
import SimpleDataTable from '@salesforce/design-system-react/components/simple-data-table';
import SimpleDataTableColumn from '@salesforce/design-system-react/components/simple-data-table/column';

const columns = [
	<SimpleDataTableColumn
		key="opportunity"
		label="Opportunity Name"
		property="opportunityName"
	/>,
	<SimpleDataTableColumn
		key="account-name"
		label="Account Name"
		property="accountName"
	/>,

	<SimpleDataTableColumn
		key="close-date"
		label="Close Date"
		property="closeDate"
	/>,

	<SimpleDataTableColumn key="stage" label="Stage" property="stage" />,

	<SimpleDataTableColumn
		key="confidence"
		label="Confidence"
		property="confidence"
	/>,

	<SimpleDataTableColumn key="amount" label="Amount" property="amount" />,

	<SimpleDataTableColumn key="contact" label="Contact" property="contact" />,
];

const items: SimpleDataTableItem[] = [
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
			<SimpleDataTable items={items} id="CustomClasses-Example">
				{columns}
			</SimpleDataTable>
		</div>
	);
}
