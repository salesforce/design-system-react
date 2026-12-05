import type {
	SimpleDataTableCellProps,
	SimpleDataTableItem,
} from '@salesforce/design-system-react/components/simple-data-table/types';
import SimpleDataTable from '@salesforce/design-system-react/components/simple-data-table';
import SimpleDataTableColumn from '@salesforce/design-system-react/components/simple-data-table/column';
import SimpleDataTableCell from '@salesforce/design-system-react/components/simple-data-table/cell';

const CustomSimpleDataTableCell = ({
	children,
	...props
}: SimpleDataTableCellProps) => (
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
	<SimpleDataTableColumn
		key="opportunity"
		label="Opportunity Name"
		property="opportunityName"
	>
		<CustomSimpleDataTableCell />
	</SimpleDataTableColumn>,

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

	<SimpleDataTableColumn key="contact" label="Contact" property="contact">
		<CustomSimpleDataTableCell />
	</SimpleDataTableColumn>,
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

export default function SimpleDataTableBasicFluidColumnBordered() {
	return (
		<div style={{ overflow: 'auto' }}>
			<SimpleDataTable
				columnBordered
				items={items}
				id="SimpleDataTableExample-columnBordered"
			>
				{columns}
			</SimpleDataTable>
		</div>
	);
}
