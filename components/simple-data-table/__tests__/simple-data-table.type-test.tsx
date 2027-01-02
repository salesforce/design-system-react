/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// Type-level regression tests, checked by `npm run typecheck`. Each
// `@ts-expect-error` fails the build if the line below it stops erroring.

import SimpleDataTable, {
	type SimpleDataTableColumnDef,
	type SimpleDataTableItem,
	type SimpleDataTableProps,
	type SimpleDataTableRowChangeHandler,
} from '../index';

interface Row {
	id: string;
	name: string;
	count: number;
}
const rows: Row[] = [{ id: '1', name: 'Acme', count: 1 }];
const nameColumn = { label: 'Name', property: 'name' } as const;

export const table = (
	<SimpleDataTable
		items={[
			{ id: '1', type: 'header-row' },
			{ id: '2', classNameRow: 'x' },
		]}
		columns={[{ property: 'id' }]}
		assistiveText={{ selectRow: 'Select' }}
	/>
);

export const unknownItemType = (
	// @ts-expect-error `type` is `'header-row'` or unset
	<SimpleDataTable items={[{ id: '1', type: 'footer-row' }]} columns={[]} />
);

export const unknownAssistiveText = (
	// @ts-expect-error `assistiveText` has no index signature
	<SimpleDataTable items={[]} columns={[]} assistiveText={{ typo: 'x' }} />
);

// `T` comes from `items` only, so a typo in `property` fails with no type
// argument.
export const columnProperty = (
	<SimpleDataTable items={rows} columns={[nameColumn]} />
);

export const typoColumnProperty = (
	<SimpleDataTable
		items={rows}
		// @ts-expect-error `property` is a key of the row type
		columns={[{ property: 'nam' }]}
	/>
);

export const unknownColumnField = (
	<SimpleDataTable
		items={rows}
		// @ts-expect-error columns have no index signature
		columns={[{ property: 'name', typo: 'x' }]}
	/>
);

// A column cannot widen the row type: the table does not infer `T` from
// `columns`.
export const columnForMissingProperty = (
	<SimpleDataTable
		items={[{ id: '1' }]}
		// @ts-expect-error `extra` is not a key of the row type inferred from `items`
		columns={[{ property: 'extra' }]}
	/>
);

export const missingColumns = (
	// @ts-expect-error `columns` is required
	<SimpleDataTable items={rows} />
);

export const noChildren = (
	// @ts-expect-error the columns are a prop, not children
	<SimpleDataTable items={rows} columns={[nameColumn]}>
		<th>Name</th>
	</SimpleDataTable>
);

export const renderCell = (
	<SimpleDataTable
		items={rows}
		columns={[
			{
				property: 'name',
				renderCell: (item, { id }) => `${item.name} ${item.count} ${id}`,
			},
			{
				property: 'count',
				title: (item) => item.name,
				// @ts-expect-error the item has the row type, which has no `missing`
				renderCell: (item) => item.missing,
			},
		]}
	/>
);

export const rowActions = (
	<SimpleDataTable
		items={rows}
		columns={[nameColumn]}
		rowActions={{
			options: [{ label: 'Edit', value: 'edit' }],
			onAction: (_event, { item, option }) => [item.name, option.value],
		}}
	/>
);

export const rowActionsItem = (
	<SimpleDataTable
		items={rows}
		columns={[nameColumn]}
		rowActions={{
			// @ts-expect-error the item has the row type, which has no `missing`
			onAction: (_event, { item }) => item.missing,
		}}
	/>
);

export const sortHandler = (
	<SimpleDataTable
		items={rows}
		columns={[{ ...nameColumn, sortable: true }]}
		onSort={(event, data) => {
			const property: keyof Row = data.property;
			return `${event.type} ${property} ${data.sortDirection}`;
		}}
	/>
);

export const sortPropertyIsKey = (
	<SimpleDataTable
		items={rows}
		columns={[nameColumn]}
		// @ts-expect-error `data.property` is a key of `Row`, so `missing` is not a key
		onSort={(_event, data) => rows[0][data.property].missing}
	/>
);

export const legacySortHandler = (
	<SimpleDataTable
		items={rows}
		columns={[nameColumn]}
		// @ts-expect-error `onSort` is `(event, data)`; the data no longer comes first
		onSort={(data: { property: string }) => data.property}
	/>
);

export const selectable = (
	<SimpleDataTable
		items={rows}
		columns={[nameColumn]}
		onRowChange={(_event, data) => data.selection.length}
		selectRows="checkbox"
		selection={[]}
	/>
);

export const missingOnRowChange = (
	// @ts-expect-error `onRowChange` is required when `selectRows` is set
	<SimpleDataTable
		items={rows}
		columns={[nameColumn]}
		selectRows="checkbox"
		selection={[]}
	/>
);

// Without `selectRows` there is no selection to change
export const notSelectable = (
	<SimpleDataTable items={rows} columns={[nameColumn]} />
);

// An interface row works: the row type needs no index signature.
export const typedRows = (
	<SimpleDataTable
		items={rows}
		columns={[nameColumn]}
		selectRows="checkbox"
		selection={[]}
		onRowChange={(_event, data) => {
			const selection: Row[] = data.selection;
			return selection.map((row) => row.name);
		}}
		renderSubHeadingRow={({ item }) => <tr>{item.name}</tr>}
	/>
);

export const typedSelectionData = (
	<SimpleDataTable
		items={rows}
		columns={[nameColumn]}
		selectRows="checkbox"
		selection={rows}
		// @ts-expect-error the selection has the row type, which has no `missing`
		onRowChange={(_event, data) => data.selection[0].missing}
	/>
);

export const explicitRowType = (
	// @ts-expect-error `items` must have the given row type
	<SimpleDataTable<Row> items={[{ id: '1' }]} columns={[nameColumn]} />
);

// A module-level column list, typed with the row type
const columns: SimpleDataTableColumnDef<Row>[] = [
	{ label: 'Name', property: 'name', primaryColumn: true },
	{ label: 'Count', property: 'count', sortable: true },
];

export const moduleLevelColumns = (
	<SimpleDataTable items={rows} columns={columns} />
);

export const moduleLevelColumnsWrongRows = (
	// @ts-expect-error the columns are for `Row`; these items have no `name`
	<SimpleDataTable items={[{ id: '1' }]} columns={columns} />
);

export const typoInTypedColumn: SimpleDataTableColumnDef<Row> = {
	// @ts-expect-error `property` is a key of the row type
	property: 'nam',
};

// An untyped item has only the fields the table reads
export const untypedRows = (
	<SimpleDataTable
		items={[{ id: '1' }]}
		columns={[{ property: 'id' }]}
		selectRows="radio"
		selection={[]}
		onRowChange={(_event, data) =>
			// @ts-expect-error `SimpleDataTableItem` has no `anything` field
			data.selection[0].anything
		}
	/>
);

// An interface row also works with the default row type
declare const defaultRowChange: SimpleDataTableRowChangeHandler;

export const interfaceRowsDefaultHandler = (
	<SimpleDataTable
		items={rows}
		columns={[nameColumn]}
		selectRows="checkbox"
		selection={[]}
		onRowChange={defaultRowChange}
	/>
);

export const interfaceRowsDefaultProps: SimpleDataTableProps = {
	items: rows,
	columns: [{ property: 'id' }],
};

// `SimpleDataTableItem` has only the fields the table reads.
export const item: SimpleDataTableItem = { id: '1', type: 'header-row' };

// @ts-expect-error `SimpleDataTableItem` has no index signature
export const itemWithField: SimpleDataTableItem = { id: '1', name: 'Acme' };

export const readItemField = (value: SimpleDataTableItem) =>
	// @ts-expect-error `SimpleDataTableItem` has no index signature
	value.name;

export const interfaceRowAsItem: SimpleDataTableItem = rows[0];

// `SimpleDataTable` is a function component, so a `ref` doesn't give the class
// instance.
export const tableRef = (
	<SimpleDataTable
		items={[]}
		columns={[]}
		// @ts-expect-error A ref has no instance to resolve to.
		ref={(instance: { handleRowToggle: () => void } | null) => instance}
	/>
);

// The class is private, so `SimpleDataTable` is not a type.
// @ts-expect-error `SimpleDataTable` is a value, not a class type.
export type TableInstance = SimpleDataTable;

// A union row type (data rows and `'header-row'` items): a column can name a
// key of any member, and `onSort` reports the same keys.
type DataRow = { id: string; name: string };
type HeadingRow = { id: string; type: 'header-row'; heading: string };
const mixedRows: (DataRow | HeadingRow)[] = [
	{ id: 'h', type: 'header-row', heading: 'Group' },
	{ id: '1', name: 'Acme' },
];
export const unionColumns = (
	<SimpleDataTable
		items={mixedRows}
		columns={[{ property: 'name' }, { property: 'heading' }]}
		onSort={(event, { property }) => {
			const key: 'id' | 'name' | 'type' | 'heading' = property;
			return key;
		}}
	/>
);
export const unionColumnTypo = (
	<SimpleDataTable
		items={mixedRows}
		// @ts-expect-error `nmae` is not a key of any row type
		columns={[{ property: 'nmae' }]}
	/>
);
