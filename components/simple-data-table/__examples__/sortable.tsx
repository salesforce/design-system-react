import { useState } from 'react';
import { SimpleDataTable } from '@salesforce/design-system-react';

type Opportunity = { id: string; name: string; stage: string };

const opportunities: Opportunity[] = [
	{ id: 'opp-2', name: 'Anypoint Upgrade', stage: 'Prospecting' },
	{ id: 'opp-1', name: 'Cloudhub Renewal', stage: 'Negotiation' },
	{ id: 'opp-3', name: 'Mobile Rollout', stage: 'Closed Won' },
];

// Sorting needs `fixedLayout`: without it, a `sortable` column renders no
// sort button. The sort is controlled: `onSort` reports the requested
// direction, and the state below sets `isSorted`, `sortDirection` and the
// row order. The table infers the row type from `items`, so `property` in
// `columns` and in `onSort` is a key of `Opportunity`.
export default function SimpleDataTableSortable() {
	const [sortProperty, setSortProperty] = useState<keyof Opportunity>('name');
	const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
	const [items, setItems] = useState(opportunities);

	return (
		<SimpleDataTable
			fixedLayout
			id="SimpleDataTableExample-sortable"
			items={items}
			columns={[
				{
					isSorted: sortProperty === 'name',
					label: 'Opportunity Name',
					primaryColumn: true,
					property: 'name',
					sortable: true,
					sortDirection: sortProperty === 'name' ? sortDirection : undefined,
				},
				{
					isSorted: sortProperty === 'stage',
					label: 'Stage',
					property: 'stage',
					sortable: true,
					sortDirection: sortProperty === 'stage' ? sortDirection : undefined,
				},
			]}
			onSort={(event, { property, sortDirection: direction }) => {
				setSortProperty(property);
				setSortDirection(direction);
				setItems(
					[...items].sort((a, b) => {
						const order = a[property].localeCompare(b[property]);
						return direction === 'desc' ? -order : order;
					})
				);
			}}
		/>
	);
}
