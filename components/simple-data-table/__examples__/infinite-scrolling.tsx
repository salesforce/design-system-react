import { useRef, useState, type SyntheticEvent } from 'react';
import type {
	SimpleDataTableCellProps,
	SimpleDataTableItem,
	SimpleDataTableSortData,
} from '@salesforce/design-system-react/components/simple-data-table/types';
import Dropdown from '@salesforce/design-system-react/components/menu-dropdown';
import SimpleDataTable from '@salesforce/design-system-react/components/simple-data-table';
import SimpleDataTableColumn from '@salesforce/design-system-react/components/simple-data-table/column';
import SimpleDataTableCell from '@salesforce/design-system-react/components/simple-data-table/cell';
import SimpleDataTableRowActions from '@salesforce/design-system-react/components/simple-data-table/row-actions';

const ITEMS: SimpleDataTableItem[] = [
	{
		id: '896a6a60',
		opportunityName: 'Acme - 1,200 Widgets',
		accountName: 'Acme',
		closeDate: '4/10/15',
		stage: 'Value Proposition',
		confidence: '70%',
		amount: '$25,000,000',
		contact: 'jrogers@acme.com',
	},
	{
		id: '44da9dcd',
		opportunityName: 'Acme - 200 Widgets',
		accountName: 'Acme',
		closeDate: '1/31/15',
		stage: 'Prospecting',
		confidence: '30%',
		amount: '$5,000,000',
		contact: 'bob@acme.com',
	},
	{
		id: 'f988a721',
		opportunityName: 'salesforce.com - 1,000 Widgets',
		accountName: 'salesforce.com',
		closeDate: '1/31/15 3:45PM',
		stage: 'Id. Decision Makers',
		confidence: '60%',
		amount: '$25,000',
		contact: 'nathan@salesforce.com',
	},
	{
		id: 'd7679cdd',
		opportunityName: 'Acme - 800 Widgets',
		accountName: 'Acme',
		closeDate: '6/11/18',
		stage: 'Value Proposition',
		confidence: '85%',
		amount: '$970,000',
		contact: 'jrogers@acme.com',
	},
	{
		id: '0085f7a0',
		opportunityName: 'Acme - 744 Widgets',
		accountName: 'Acme',
		closeDate: '4/15/17',
		stage: 'Prospecting',
		confidence: '56%',
		amount: '$3,110,000',
		contact: 'bob@acme.com',
	},
	{
		id: 'b7acc778',
		opportunityName: 'salesforce.com - 847 Widgets',
		accountName: 'salesforce.com',
		closeDate: '5/23/18 1:02PM',
		stage: 'Id. Decision Makers',
		confidence: '62%',
		amount: '$18,000',
		contact: 'nathan@salesforce.com',
	},
	{
		id: '17991de5',
		opportunityName: 'Acme - 1,621 Widgets',
		accountName: 'Acme',
		closeDate: '5/16/17',
		stage: 'Value Proposition',
		confidence: '70%',
		amount: '$23,600,000',
		contact: 'jrogers@acme.com',
	},
	{
		id: '09b2cee9',
		opportunityName: 'Acme - 430 Widgets',
		accountName: 'Acme',
		closeDate: '6/12/18',
		stage: 'Prospecting',
		confidence: '42%',
		amount: '$4,222,222',
		contact: 'bob@acme.com',
	},
	{
		id: 'd0035700',
		opportunityName: 'salesforce.com - 677 Widgets',
		accountName: 'salesforce.com',
		closeDate: '7/21/17 10:11AM',
		stage: 'Id. Decision Makers',
		confidence: '42%',
		amount: '$24,200',
		contact: 'nathan@salesforce.com',
	},
	{
		id: '4a526f0c',
		opportunityName: 'Acme - 1,444 Widgets',
		accountName: 'Acme',
		closeDate: '3/18/18',
		stage: 'Value Proposition',
		confidence: '66%',
		amount: '$22,000,000',
		contact: 'jrogers@acme.com',
	},
	{
		id: '9a5dbdb2',
		opportunityName: 'Acme - 320 Widgets',
		accountName: 'Acme',
		closeDate: '1/31/18',
		stage: 'Prospecting',
		confidence: '36%',
		amount: '$4,322,000',
		contact: 'bob@acme.com',
	},
	{
		id: '356dbb52',
		opportunityName: 'salesforce.com - 4,000 Widgets',
		accountName: 'salesforce.com',
		closeDate: '2/21/17 8:33PM',
		stage: 'Id. Decision Makers',
		confidence: '72%',
		amount: '$15,000',
		contact: 'nathan@salesforce.com',
	},
];

const CustomSimpleDataTableCell = ({
	children,
	...props
}: SimpleDataTableCellProps) => (
	<SimpleDataTableCell
		title={typeof children === 'string' ? children : undefined}
		{...props}
	>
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

export default function SimpleDataTableInfiniteScrolling() {
	const [sortColumn, setSortColumn] = useState('opportunityName');
	const [sortColumnDirection, setSortColumnDirection] = useState<
		Record<string, 'asc' | 'desc'>
	>({
		opportunityName: 'asc',
	});
	const [items, setItems] = useState<SimpleDataTableItem[]>(ITEMS);
	const [selection, setSelection] = useState<SimpleDataTableItem[]>([]);
	const [hasMore, setHasMore] = useState(true);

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

	const isLoading = useRef(false);
	const page = useRef(0);

	const handleLoadMore = () => {
		if (!isLoading.current) {
			setTimeout(() => {
				const moreItems = ITEMS.map((item) => ({
					...item,
					id: `${item.id}${page.current}`,
				}));
				page.current += 1;
				setItems((current) => current.concat(moreItems));
				setHasMore(page.current !== 5);
				isLoading.current = false;
			}, 1000);
		}
		isLoading.current = true;
	};

	return (
		<div
			style={{
				height: '200px',
			}}
		>
			<SimpleDataTable
				assistiveText={{
					actionsHeader: 'actions',
					columnSort: 'sort this column',
					columnSortedAscending: 'asc',
					columnSortedDescending: 'desc',
					selectAllRows: 'Select all rows',
					selectRow: 'Select this row',
				}}
				fixedHeader
				fixedLayout
				items={items}
				id="SimpleDataTableExample-FixedHeaders"
				onRowChange={(event, data) => setSelection(data.selection)}
				onSort={handleSort}
				selection={selection}
				selectRows="checkbox"
				hasMore={hasMore}
				onLoadMore={handleLoadMore}
			>
				<SimpleDataTableColumn
					isSorted={sortColumn === 'opportunityName'}
					label="Name"
					primaryColumn
					property="opportunityName"
					sortable
					sortDirection={sortColumnDirection.opportunityName}
				>
					<CustomSimpleDataTableCell />
				</SimpleDataTableColumn>
				<SimpleDataTableColumn label="Account Name" property="accountName" />
				<SimpleDataTableColumn label="Close Date" property="closeDate" />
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
