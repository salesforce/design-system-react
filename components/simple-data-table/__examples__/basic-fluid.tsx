import {
	SimpleDataTable,
	SimpleDataTableCell,
	SimpleDataTableColumn,
	type SimpleDataTableCellProps,
	type SimpleDataTableItem,
} from '@salesforce/design-system-react';

// The row type. The table infers it from `items`, and a column given it
// checks `property` against its keys.
type Opportunity = SimpleDataTableItem & {
	opportunityName: string;
	accountName: string;
	closeDate: string;
	stage: string;
	confidence: string;
	amount: string;
	contact: string;
};

const CustomSimpleDataTableCell = ({
	children,
	...props
}: SimpleDataTableCellProps<Opportunity>) => (
	<SimpleDataTableCell {...props}>
		<a
			href="#record"
			onClick={(event) => {
				event.preventDefault();
			}}
		>
			{children}
		</a>
	</SimpleDataTableCell>
);

const columns = [
	<SimpleDataTableColumn<Opportunity>
		key="opportunity"
		label="Opportunity Name"
		property="opportunityName"
	>
		<CustomSimpleDataTableCell />
	</SimpleDataTableColumn>,

	<SimpleDataTableColumn<Opportunity>
		key="account-name"
		label="Account Name"
		property="accountName"
	/>,

	<SimpleDataTableColumn<Opportunity>
		key="close-date"
		label="Close Date"
		property="closeDate"
	/>,

	<SimpleDataTableColumn<Opportunity>
		key="stage"
		label="Stage"
		property="stage"
	/>,

	<SimpleDataTableColumn<Opportunity>
		key="confidence"
		label="Confidence"
		property="confidence"
	/>,

	<SimpleDataTableColumn<Opportunity>
		key="amount"
		label="Amount"
		property="amount"
	/>,

	<SimpleDataTableColumn<Opportunity>
		key="contact"
		label="Contact"
		property="contact"
	>
		<CustomSimpleDataTableCell />
	</SimpleDataTableColumn>,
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

export default function SimpleDataTableBasicFluid() {
	return (
		<div style={{ overflow: 'auto' }}>
			<SimpleDataTable items={items} id="SimpleDataTableExample-1-default">
				{columns}
			</SimpleDataTable>
		</div>
	);
}
