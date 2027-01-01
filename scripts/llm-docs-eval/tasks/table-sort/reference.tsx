import { useState } from 'react';
import {
	SimpleDataTable,
	SimpleDataTableColumn,
	type SimpleDataTableItem,
} from '@salesforce/design-system-react';

const initial: SimpleDataTableItem[] = [
	{ id: '1', name: 'Initech', revenue: '300' },
	{ id: '2', name: 'Acme', revenue: '100' },
	{ id: '3', name: 'Globex', revenue: '200' },
];

export default function Solution() {
	const [items, setItems] = useState(initial);
	const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>();
	return (
		<SimpleDataTable
			id="accounts"
			fixedLayout
			items={items}
			onSort={(_event, { property, sortDirection: direction }) => {
				setSortDirection(direction);
				setItems(
					[...items].sort((a, b) => {
						const order = String(a[property]).localeCompare(
							String(b[property])
						);
						return direction === 'desc' ? -order : order;
					})
				);
			}}
		>
			<SimpleDataTableColumn
				label="Name"
				property="name"
				sortable
				isSorted={sortDirection !== undefined}
				sortDirection={sortDirection}
			/>
			<SimpleDataTableColumn label="Revenue" property="revenue" />
		</SimpleDataTable>
	);
}
