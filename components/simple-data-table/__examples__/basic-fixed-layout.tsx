import type { SimpleDataTableItem } from '@salesforce/design-system-react/components/simple-data-table/types';
import SimpleDataTable from '@salesforce/design-system-react/components/simple-data-table';
import SimpleDataTableColumn from '@salesforce/design-system-react/components/simple-data-table/column';

const columns = [
	<SimpleDataTableColumn
		key="opportunity"
		label="Opportunity Name"
		property="opportunityName"
		width="6em"
	/>,

	<SimpleDataTableColumn
		key="account-name"
		label="Account Name"
		property="accountName"
		width="5em"
	/>,

	<SimpleDataTableColumn
		key="close-date"
		label="Close Date"
		property="closeDate"
		width="5em"
	/>,

	<SimpleDataTableColumn
		key="stage"
		label="Stage"
		property="stage"
		width="5em"
	/>,

	<SimpleDataTableColumn
		key="confidence"
		label="Confidence"
		property="confidence"
		width="5em"
	/>,

	<SimpleDataTableColumn
		key="amount"
		label="Amount"
		property="amount"
		width="5em"
	/>,

	<SimpleDataTableColumn
		key="contact"
		label="Contact"
		property="contact"
		width="6em"
	/>,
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
				items={items}
				id="SimpleDataTableExample-1-default"
				fixedLayout
			>
				{columns}
			</SimpleDataTable>
		</div>
	);
}
