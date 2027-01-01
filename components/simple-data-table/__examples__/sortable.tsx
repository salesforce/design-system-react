import { useState, type SyntheticEvent } from 'react';
import {
	SimpleDataTable,
	SimpleDataTableColumn,
	type SimpleDataTableItem,
	type SimpleDataTableSortData,
} from '@salesforce/design-system-react';

const opportunities: SimpleDataTableItem[] = [
	{ id: 'opp-2', name: 'Anypoint Upgrade', stage: 'Prospecting' },
	{ id: 'opp-1', name: 'Cloudhub Renewal', stage: 'Negotiation' },
	{ id: 'opp-3', name: 'Mobile Rollout', stage: 'Closed Won' },
];

// Sorting needs `fixedLayout`: without it, a `sortable` column renders no
// sort button. The sort is controlled: `onSort` reports the requested
// direction, and the state below sets `isSorted`, `sortDirection` and the
// row order.
export default function SimpleDataTableSortable() {
	const [sortProperty, setSortProperty] = useState('name');
	const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
	const [items, setItems] = useState(opportunities);

	const handleSort = (event: SyntheticEvent, data: SimpleDataTableSortData) => {
		setSortProperty(data.property);
		setSortDirection(data.sortDirection);
		setItems(
			[...items].sort((a, b) => {
				const order = String(a[data.property]).localeCompare(
					String(b[data.property])
				);
				return data.sortDirection === 'desc' ? -order : order;
			})
		);
	};

	return (
		<SimpleDataTable
			fixedLayout
			id="SimpleDataTableExample-sortable"
			items={items}
			onSort={handleSort}
		>
			<SimpleDataTableColumn
				isSorted={sortProperty === 'name'}
				label="Opportunity Name"
				primaryColumn
				property="name"
				sortable
				sortDirection={sortProperty === 'name' ? sortDirection : undefined}
			/>
			<SimpleDataTableColumn
				isSorted={sortProperty === 'stage'}
				label="Stage"
				property="stage"
				sortable
				sortDirection={sortProperty === 'stage' ? sortDirection : undefined}
			/>
		</SimpleDataTable>
	);
}
