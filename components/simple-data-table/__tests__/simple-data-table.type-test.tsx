/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// Type-level regression tests, checked by `npm run typecheck`. Each
// `@ts-expect-error` fails the build if the line below it stops erroring.

import SimpleDataTable, {
	type SimpleDataTableItem,
	type SimpleDataTableProps,
	type SimpleDataTableRow,
	type SimpleDataTableRowChangeHandler,
} from '../index';
import SimpleDataTableColumn from '../column';
import SimpleDataTableRowActions from '../row-actions';
import type { SimpleDataTableCellProps } from '../cell';

export const table = (
	<SimpleDataTable
		items={[
			{ id: '1', type: 'header-row' },
			{ id: '2', classNameRow: 'x' },
		]}
		assistiveText={{ selectRow: 'Select' }}
	>
		<SimpleDataTableColumn label="Name" property="name" />
	</SimpleDataTable>
);

export const unknownItemType = (
	// @ts-expect-error `type` is `'header-row'` or unset
	<SimpleDataTable items={[{ id: '1', type: 'footer-row' }]} />
);

export const unknownAssistiveText = (
	// @ts-expect-error `assistiveText` has no index signature
	<SimpleDataTable items={[]} assistiveText={{ typo: 'x' }} />
);

export const unknownColumnProp = (
	// @ts-expect-error columns have no index signature
	<SimpleDataTableColumn property="name" typo="x" />
);

export const rowActions = (
	<SimpleDataTableRowActions
		options={[{ label: 'Edit', value: 'edit' }]}
		onAction={(event, { item, option }) => [item.id, option.value]}
	/>
);

const items = [{ id: '1' }];

export const selectable = (
	<SimpleDataTable
		items={items}
		onRowChange={(_event, data) => data.selection.length}
		selectRows="checkbox"
		selection={[]}
	/>
);

export const missingOnRowChange = (
	// @ts-expect-error `onRowChange` is required when `selectRows` is set
	<SimpleDataTable items={items} selectRows="checkbox" selection={[]} />
);

// Without `selectRows` there is no selection to change
export const notSelectable = <SimpleDataTable items={items} />;

export const sortHandler = (
	<SimpleDataTable
		items={items}
		onSort={(event, data) =>
			`${event.type} ${data.property} ${data.sortDirection}`
		}
	/>
);

export const legacySortHandler = (
	<SimpleDataTable
		items={items}
		// @ts-expect-error `onSort` is `(event, data)`; the data no longer comes first
		onSort={(data: { property: string }) => data.property}
	/>
);

// The table is generic over the row type. An interface row works: the
// row type needs no index signature.
interface Row {
	id: string;
	name: string;
}
const rows: Row[] = [{ id: '1', name: 'Acme' }];

export const typedRows = (
	<SimpleDataTable
		items={rows}
		selectRows="checkbox"
		selection={[]}
		onRowChange={(_event, data) => {
			const selection: Row[] = data.selection;
			return selection.map((row) => row.name);
		}}
		renderSubHeadingRow={({ item }) => <tr>{item.name}</tr>}
	>
		<SimpleDataTableColumn<Row> label="Name" property="name" />
	</SimpleDataTable>
);

export const typedSelectionData = (
	<SimpleDataTable
		items={rows}
		selectRows="checkbox"
		selection={rows}
		// @ts-expect-error the selection has the row type, which has no `missing`
		onRowChange={(_event, data) => data.selection[0].missing}
	/>
);

export const explicitRowType = (
	// @ts-expect-error `items` must have the given row type
	<SimpleDataTable<Row> items={[{ id: '1' }]} />
);

export const typedColumnProperty = (
	// @ts-expect-error `property` is a key of the row type
	<SimpleDataTableColumn<Row> property="nam" />
);

export const typedRowActions = (
	<SimpleDataTableRowActions<Row>
		options={[{ label: 'Edit', value: 'edit' }]}
		onAction={(_event, { item }) => item.name}
	/>
);

export const typedRowActionsItem = (
	<SimpleDataTableRowActions<Row>
		// @ts-expect-error the item has the row type, which has no `missing`
		onAction={(_event, { item }) => item.missing}
	/>
);

export const TypedCell = ({ item }: SimpleDataTableCellProps<Row>) => (
	<td>{item?.name}</td>
);

// Untyped rows and columns use `SimpleDataTableRow`, which allows any field.
export const untypedRows = (
	<SimpleDataTable
		items={[{ id: '1', anything: 1 }]}
		selectRows="radio"
		selection={[]}
		onRowChange={(_event, data) => data.selection[0].anything}
	>
		<SimpleDataTableColumn label="Anything" property="anything" />
	</SimpleDataTable>
);

export const untypedRow: SimpleDataTableRow = { id: '1', anything: 1 };

// An interface row also works with the untyped table types. An interface has
// no implicit index signature, so a `Record<string, unknown>` default row
// type rejected it.
declare const untypedRowChange: SimpleDataTableRowChangeHandler;

export const interfaceRowsUntypedHandler = (
	<SimpleDataTable
		items={rows}
		selectRows="checkbox"
		selection={[]}
		onRowChange={untypedRowChange}
	/>
);

export const interfaceRowsUntypedProps: SimpleDataTableProps = { items: rows };

export const interfaceRowAsUntypedRow: SimpleDataTableRow = rows[0];

// `SimpleDataTableItem` has only the fields the table reads.
export const item: SimpleDataTableItem = { id: '1', type: 'header-row' };

// @ts-expect-error `SimpleDataTableItem` has no index signature
export const itemWithField: SimpleDataTableItem = { id: '1', name: 'Acme' };

export const readItemField = (value: SimpleDataTableItem) =>
	// @ts-expect-error `SimpleDataTableItem` has no index signature
	value.name;
