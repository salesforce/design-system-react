import { useState } from 'react';
import {
	SimpleDataTable,
	type SimpleDataTableRenderSubHeadingRowData,
} from '@salesforce/design-system-react';

type Opportunity = {
	id: string;
	opportunityName: string;
	accountName: string;
	closeDate: string;
	stage: string;
	confidence: string;
	amount: string;
	contact: string;
	headerId?: string;
};

// A sub-heading row. `renderSubHeadingRow` renders the rows with
// `type: 'header-row'`; the other rows name their heading in `headerId`.
type HeaderRow = {
	type: 'header-row';
	id: string;
	heading: string;
	ariaLevel: number;
};

type Row = HeaderRow | Opportunity;

const isHeaderRow = (item: Row): item is HeaderRow =>
	'type' in item && item.type === 'header-row';

const renderHeaderRow = ({
	columns,
	item,
}: SimpleDataTableRenderSubHeadingRowData<Row>) =>
	isHeaderRow(item) ? (
		// +1 colSpan due to selection.
		<tr>
			<th
				style={{ backgroundColor: '#fff', padding: '0.5rem 1.25rem' }}
				id={item.id}
				colSpan={columns.length + 1}
				scope="colgroup"
			>
				<p
					style={{ fontWeight: 700 }}
					role="heading"
					aria-level={item.ariaLevel}
				>
					{item.heading}
				</p>
			</th>
		</tr>
	) : null;

const items: Row[] = [
	{
		type: 'header-row',
		id: 'header-row-example-id-1',
		heading: 'Argentina',
		ariaLevel: 1,
	},
	{
		id: '8IKSDFZV91',
		headerId: 'header-row-example-id-1',
		opportunityName: 'Mule Systems',
		accountName: 'MuleSoft',
		closeDate: '3/31/17 2:05PM',
		stage: 'Processing',
		confidence: '80%',
		amount: '$14,000',
		contact: 'bob@mulesoft.com',
	},
	{
		id: '8IKZHZZV80',
		opportunityName: 'Acme - 1,200 Widgets',
		headerId: 'header-row-example-id-1',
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
		headerId: 'header-row-example-id-1',
		accountName: 'Acme',
		closeDate: '1/31/15',
		stage: 'Prospecting',
		confidence: '30%',
		amount: '$5,000,000',
		contact: 'bob@acme.com',
	},
	{
		type: 'header-row',
		id: 'header-row-example-id-2',
		heading: 'Argentina > Autonomous City of Buenos Aires',
		ariaLevel: 2,
	},
	{
		id: '8SDFDSZHZZV34',
		headerId: 'header-row-example-id-2',
		opportunityName: 'salesforce.com - 5,000 Widgets',
		accountName: 'MulesSoft',
		closeDate: '10/31/18 4:15AM',
		stage: 'Id. Decision Makers',
		confidence: '35%',
		amount: '$50,000',
		contact: 'chyral@salesforce.com',
	},
	{
		type: 'header-row',
		id: 'header-row-example-id-3',
		heading: 'Argentina > Autonomous City of Buenos Aires > Belgrano',
		ariaLevel: 3,
	},
	{
		id: '8IKZHWERWRV81',
		headerId: 'header-row-example-id-3',
		opportunityName: 'salesforce.com - 1,000 Widgets',
		accountName: 'salesforce.com',
		closeDate: '1/31/15 3:45PM',
		stage: 'Id. Decision Makers',
		confidence: '60%',
		amount: '$25,000',
		contact: 'nathan@salesforce.com',
	},
];

export default function SimpleDataTableAdvancedHeaderRow() {
	const [selection, setSelection] = useState<Row[]>([]);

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
				items={items}
				id="SimpleDataTableExample-2"
				onRowChange={(event, data) => setSelection(data.selection)}
				selection={selection}
				selectRows="checkbox"
				renderSubHeadingRow={renderHeaderRow}
				columns={[
					{
						label: 'Name',
						primaryColumn: true,
						property: 'opportunityName',
						width: '10rem',
					},
					{
						label: 'Account Name',
						property: 'accountName',
						width: '8rem',
					},
					{ label: 'Close Date', property: 'closeDate' },
					{ label: 'Stage', property: 'stage' },
					{ label: 'Confidence', property: 'confidence' },
					{ label: 'Amount', property: 'amount' },
					{ label: 'Contact', property: 'contact' },
				]}
			/>
		</div>
	);
}
