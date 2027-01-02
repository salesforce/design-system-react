import { useState } from 'react';
import {
	SimpleDataTable,
	type SimpleDataTableColumnDef,
} from '@salesforce/design-system-react';

type Account = { id: string; name: string; revenue: string };

const initial: Account[] = [
	{ id: '1', name: 'Initech', revenue: '300' },
	{ id: '2', name: 'Acme', revenue: '100' },
	{ id: '3', name: 'Globex', revenue: '200' },
];

export default function Solution() {
	const [items, setItems] = useState(initial);
	const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>();
	const columns: SimpleDataTableColumnDef<Account>[] = [
		{
			label: 'Name',
			property: 'name',
			sortable: true,
			isSorted: sortDirection !== undefined,
			sortDirection,
		},
		{ label: 'Revenue', property: 'revenue' },
	];
	return (
		<SimpleDataTable
			id="accounts"
			fixedLayout
			items={items}
			columns={columns}
			onSort={(_event, { property, sortDirection: direction }) => {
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
