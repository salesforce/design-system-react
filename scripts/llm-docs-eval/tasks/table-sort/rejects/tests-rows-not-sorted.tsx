// Reject: sets the sort direction but never sorts the rows. The tests must fail.
// expect: expected [ 'Initech', 'Acme', 'Globex' ] to deeply equal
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
	const [items] = useState(initial);
	const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>();
	return (
		<SimpleDataTable
			id="accounts"
			fixedLayout
			items={items}
			onSort={(_event, { sortDirection: direction }) => {
				setSortDirection(direction);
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
