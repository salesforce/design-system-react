/**
 * Type definitions for SimpleDataTable component and subcomponents
 */

import {
	ReactElement,
	ReactNode,
	CSSProperties,
	KeyboardEvent,
	MouseEvent,
	SyntheticEvent,
	AnchorHTMLAttributes,
} from 'react';
import type { MenuDropdownOption, MenuDropdownProps } from '../menu-dropdown';
import type { MenuDropdownBaseProps } from '../menu-dropdown/menu-dropdown';

// ============================================================================
// Core Types
// ============================================================================

/**
 * The fields the table reads from a row. Your row type adds its own fields,
 * for example `type Account = { id: string; name: string }`. The table infers
 * the row type from `items`, so `columns`, `selection` and the callbacks use
 * it with no type argument.
 */
export type SimpleDataTableItem = {
	/** Unique, stable identifier. Selection and disabled selection are matched by `id`, so fresh item objects (e.g. from a store) still match. */
	id: string;
	classNameRow?: string;
	/** `'header-row'` renders the item with `renderSubHeadingRow` instead of as a data row. */
	type?: 'header-row';
	headerId?: string;
};

export type SimpleDataTableSelection<
	T extends SimpleDataTableItem = SimpleDataTableItem,
> = T;

/**
 * A field name of the row type: a string key of `T`. When `T` is a union (for
 * example data rows and `'header-row'` items), a key of any member.
 */
export type SimpleDataTableProperty<
	T extends SimpleDataTableItem = SimpleDataTableItem,
> = T extends unknown ? Extract<keyof T, string> : never;

/** Second argument of a column's `renderCell` */
export interface SimpleDataTableRenderCellData {
	/** The cell's HTML id. Use it to build unique ids for elements in the cell. */
	id: string;
}

/**
 * One column of the table, in `columns`. `property` is a key of the row type
 * that the table infers from `items`.
 */
export interface SimpleDataTableColumnDef<
	T extends SimpleDataTableItem = SimpleDataTableItem,
> {
	/** The row field that the column shows. It is also the column's key and the `property` that `onSort` reports. */
	// `NoInfer` wraps the key union, not `T`: `SimpleDataTableProperty<NoInfer<T>>`
	// does not distribute over a union row type, so it gives only the shared keys.
	property: NoInfer<SimpleDataTableProperty<T>>;
	/** The column header. A string is also the cell's `data-label` in the stacked layouts. */
	label?: ReactNode;
	/** Renders the cells as row headers (`th`). Usually the first column. */
	primaryColumn?: boolean;
	/**
	 * Renders the cell content for a row. Without it, the cell shows
	 * `item[property]`. Return text, or an element such as
	 * `SimpleDataTableInteractiveLink`; the table renders the cell element.
	 */
	renderCell?: (
		item: NoInfer<T>,
		data: SimpleDataTableRenderCellData
	) => ReactNode;
	/** Highlights the table's `search` text in the cell content. */
	highlight?: boolean;
	/** The cell's hover text. Defaults to the cell text. */
	title?: string | ((item: NoInfer<T>) => string);
	/** Adds `slds-truncate` to the cell. */
	truncate?: boolean;
	/** Column width, for example `'8rem'`. Use it with `fixedLayout`. */
	width?: string;
	/** Renders a sort button in the header. Needs `fixedLayout` on the table; the table's `onSort` reports the click. */
	sortable?: boolean;
	/** Marks the column as sorted. Controlled: update it in the table's `onSort`. */
	isSorted?: boolean;
	/** The current sort direction. Controlled: `onSort` reports the requested next direction. */
	sortDirection?: 'asc' | 'desc';
	/** Sort descending first when the column is not sorted. */
	isDefaultSortDescending?: boolean;
}

/** The `rowActions` prop: a menu at the end of each row. */
export interface SimpleDataTableRowActionsConfig<
	T extends SimpleDataTableItem = SimpleDataTableItem,
> {
	/** Description of the menu for screenreaders */
	assistiveText?: {
		/** Label for the actions menu button. Defaults to the English text `Actions`. */
		icon?: string;
	};
	/** Class names to be added to the actions menu */
	className?: string;
	/** Disable hint styling */
	noHint?: boolean;
	/** Called when a menu option is selected, with the click or keydown event, the row's `item` and the `option` */
	onAction?: (
		event: MouseEvent | KeyboardEvent,
		data: SimpleDataTableRowActionData<T>
	) => void;
	/** Menu options */
	options?: MenuDropdownProps['options'];
	/** A `MenuDropdown` element. Its props override the defaults; its `onSelect` runs after `onAction`. */
	dropdown?: ReactElement<Partial<MenuDropdownBaseProps>>;
}

// ============================================================================
// Assistive Text
// ============================================================================

export interface SimpleDataTableAssistiveText {
	/** Header of the row actions column. Defaults to `'Actions'`. */
	actionsHeader?: string;
	/** Text before the column label on a sortable column header. Defaults to `'Sort by: '`. */
	columnSort?: string;
	/** Text for a column sorted in ascending order. Defaults to `'Sorted Ascending'`. */
	columnSortedAscending?: string;
	/** Text for a column sorted in descending order. Defaults to `'Sorted Descending'`. */
	columnSortedDescending?: string;
	/** Label of the checkbox that selects all rows. Defaults to `'Select all rows'`. */
	selectAllRows?: string;
	/** Label of the checkbox or radio that selects a row. Defaults to `'Select row'`. */
	selectRow?: string;
	/** Label of the radio group header when `selectRows` is `'radio'`. Defaults to `'Choose a row to select'`. */
	selectRowGroup?: string;
	/** Label of the spinner while more rows load. Defaults to `'Loading more'`. */
	loadingMore?: string;
}

// ============================================================================
// Event Data Types
// ============================================================================

export interface SimpleDataTableSortData<
	T extends SimpleDataTableItem = SimpleDataTableItem,
> {
	/** The `property` of the column whose header was clicked */
	property: NoInfer<SimpleDataTableProperty<T>>;
	/** The requested sort direction */
	sortDirection: 'asc' | 'desc';
}

export interface SimpleDataTableLoadMoreData {
	/** What found the scroller near its end: a scroll, a resize, or a re-render */
	trigger: 'scroll' | 'resize' | 'update';
}

export interface SimpleDataTableRowActionData<
	T extends SimpleDataTableItem = SimpleDataTableItem,
> {
	/** The row's item */
	item: T;
	/** The selected menu option */
	option: MenuDropdownOption;
}

export interface SimpleDataTableRowChangeData<
	T extends SimpleDataTableItem = SimpleDataTableItem,
> {
	/** The requested next selection. The table does not apply it; update `selection` to accept it. */
	selection: T[];
}

export interface SimpleDataTableToggleAllData {
	checked: boolean;
}

// ============================================================================
// SimpleDataTable Main Props
// ============================================================================

/**
 * Data passed to `renderSubHeadingRow`
 */
export interface SimpleDataTableRenderSubHeadingRowData<
	T extends SimpleDataTableItem = SimpleDataTableItem,
> {
	assistiveText: SimpleDataTableAssistiveText;
	/** The item's `classNameRow` */
	classNameRow?: string;
	/** The table's `columns` */
	columns: readonly SimpleDataTableColumnDef<T>[];
	/** The row's HTML id */
	id: string;
	/** The `header-row` item */
	item: NoInfer<T>;
	/** The table's HTML id */
	tableId: string;
}

export type SimpleDataTableRowChangeHandler<
	T extends SimpleDataTableItem = SimpleDataTableItem,
> = (event: SyntheticEvent, data: SimpleDataTableRowChangeData<T>) => void;

/**
 * Selection props when rows are selectable. Selection is data: `selection` is
 * required and the table renders exactly what it says. Clicking a row or the
 * select-all checkbox calls `onRowChange` with the requested next selection;
 * nothing changes until the parent passes a new `selection`.
 */
export interface SimpleDataTableSelectableProps<
	T extends SimpleDataTableItem = SimpleDataTableItem,
> {
	/** Row selection UX pattern */
	selectRows: true | 'checkbox' | 'radio';
	/** The selected rows. Matched to `items` by `id`. Required when `selectRows` is set; pass `[]` for no selection. */
	selection: readonly NoInfer<T>[];
	/**
	 * Called when the user selects or deselects a row, or toggles all rows. `data.selection` is the requested next selection; the table keeps rendering the `selection` prop until the parent updates it. Required when `selectRows` is set.
	 */
	onRowChange: SimpleDataTableRowChangeHandler<NoInfer<T>>;
}

/**
 * Selection props when rows are not selectable.
 */
export interface SimpleDataTableNonSelectableProps<
	T extends SimpleDataTableItem = SimpleDataTableItem,
> {
	/** Row selection UX pattern */
	selectRows?: false;
	/** The selected rows. Matched to `items` by `id`. Only rendered when `selectRows` is set. */
	selection?: readonly NoInfer<T>[];
	/** Called when the selection changes. Only fires when `selectRows` is set. */
	onRowChange?: SimpleDataTableRowChangeHandler<NoInfer<T>>;
}

export interface SimpleDataTableBaseProps<
	T extends SimpleDataTableItem = SimpleDataTableItem,
> {
	/** Assistive text for accessibility */
	assistiveText?: SimpleDataTableAssistiveText;
	/**
	 * The columns, in order. Each `property` is a key of the row type:
	 * `[{ property: 'name', label: 'Name', primaryColumn: true }]`.
	 */
	columns: readonly SimpleDataTableColumnDef<T>[];
	/** Adds a menu at the end of each row: `{ options, onAction }`. */
	rowActions?: SimpleDataTableRowActionsConfig<NoInfer<T>>;
	/** Class names to be added to the table */
	className?: string | string[] | Record<string, boolean>;
	/** A variant which adds border to the vertical columns */
	columnBordered?: boolean;
	/** Enable fixed headers and scrolling */
	fixedHeader?: boolean;
	/** Use for advanced table (selectable, sortable rows). Required for sorting: without it, a `sortable` column renders no sort button. */
	fixedLayout?: boolean;
	/** When fixedHeader is true, shows spinner if more data loading */
	hasMore?: boolean;
	/** @deprecated Use `renderSubHeadingRow` instead. Also receives `key`, which `renderSubHeadingRow` doesn't need. */
	onRenderSubHeadingRow?: (
		data: SimpleDataTableRenderSubHeadingRowData<T> & { key: string }
	) => ReactNode;
	/**
	 * Renders the row for each item with `type: 'header-row'`, in place of a data row. Use it for subheadings that describe the next section of the table. Receives `{ assistiveText, classNameRow, columns, id, item, tableId }` and returns a `<tr>`; the table sets the row's `key`.
	 */
	renderSubHeadingRow?: (
		data: SimpleDataTableRenderSubHeadingRowData<T>
	) => ReactNode;
	/** Unique ID for keyboard navigation and ARIA support */
	id?: string;
	/** The rows. The table infers the row type from this prop. */
	items: readonly T[];
	/** Removes the header from the data table */
	isHeadless?: boolean;
	/** Makes SimpleDataTable joinable with PageHeader */
	joined?: boolean;
	/** Determines when to trigger infinite loading */
	loadMoreOffset?: number;
	/** Enables keyboard navigation for advanced table */
	keyboardNavigation?: boolean;
	/** A variant which removes hover style on rows */
	noRowHover?: boolean;
	/**
	 * @deprecated The table repositions its fixed headers itself when the
	 * scroller or table resizes. Still called until GA.
	 */
	onFixedHeaderResize?: (
		event: Event | undefined,
		data: { headerRefs: HTMLElement[]; scrollerRef: HTMLElement | null }
	) => void;
	/**
	 * Called when `hasMore` is set and the scroller is within `loadMoreOffset` of its end.
	 * `event` is the scroll or window resize event, or `undefined` after a re-render or a
	 * `ResizeObserver` resize; `data.trigger` says which.
	 */
	onLoadMore?: (
		event: Event | undefined,
		data: SimpleDataTableLoadMoreData
	) => void;
	/**
	 * Called when a sortable column header is clicked. `data.property` is the column and
	 * `data.sortDirection` the requested direction; update the columns' `isSorted` and
	 * `sortDirection` to apply it.
	 */
	onSort?: (event: SyntheticEvent, data: SimpleDataTableSortData<T>) => void;
	/**
	 * @deprecated The table watches its own size with a `ResizeObserver`, so
	 * there is no `window` listener to replace. Still called until GA.
	 */
	onToggleFixedHeaderListeners?: (
		event: Record<string, unknown>,
		data: {
			attach: boolean;
			resizeHandler: (event?: Event) => void;
			scrollerRef: HTMLElement | null;
		}
	) => void;
	/** Rows whose selection can't be changed. Matched to `items` by `id`. */
	disabledSelection?: readonly NoInfer<T>[];
	/** Stacked variant for smaller viewports */
	stacked?: boolean;
	/** Stacked horizontal variant for smaller viewports */
	stackedHorizontal?: boolean;
	/** Striped alternating rows variant */
	striped?: boolean;
	/** Custom styles for the table */
	style?: CSSProperties;
	/** Removes horizontal borders */
	unborderedRow?: boolean;
	/** Removes horizontal padding */
	unbufferedCell?: boolean;
	/** The text (or pattern) that `highlight` columns highlight in their cells */
	search?: string | RegExp;
}

export type SimpleDataTableProps<
	T extends SimpleDataTableItem = SimpleDataTableItem,
> = SimpleDataTableBaseProps<T> &
	(SimpleDataTableSelectableProps<T> | SimpleDataTableNonSelectableProps<T>);

// ============================================================================
// Context Types
// ============================================================================

export type SimpleDataTableMode = 'NAVIGATION' | 'ACTIONABLE';

export interface SimpleDataTableActiveCell {
	rowIndex: number;
	columnIndex: number;
}

export interface SimpleDataTableTableContext {
	activeCell: SimpleDataTableActiveCell;
	activeElement: string | null;
	mode: SimpleDataTableMode;
	tableHasFocus: boolean;
	changeActiveCell: (rowIndex: number, columnIndex: number) => void;
	changeActiveElement: (elementId: string | null) => void;
	handleKeyDown: (event: React.KeyboardEvent) => void;
	registerInteractiveElement: (
		rowIndex: number,
		columnIndex: number,
		elementId: string
	) => void;
	allowKeyboardNavigation: boolean;
	setAllowKeyboardNavigation: (allow: boolean) => void;
}

export interface SimpleDataTableCellContext {
	rowIndex: number;
	columnIndex: number;
}

// ============================================================================
// InteractiveElement HOC Props
// ============================================================================

export interface SimpleDataTableInteractiveElementProps {
	/** Called when the element gets focus, after the wrapper makes its cell active. */
	onFocus?: (event: React.FocusEvent) => void;
	/** Called after the wrapper focuses the element */
	onRequestFocus?: () => void;
	/** Ignored: the wrapper sets `tabIndex` to `0` in actionable mode and `-1` in navigation mode. */
	tabIndex?: number;
}

/**
 * Props of `SimpleDataTableInteractiveLink`: the attributes of an `a` element.
 * The table sets `tabIndex` and focuses the link during keyboard navigation.
 */
export interface SimpleDataTableInteractiveLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
	/** The link text or content. */
	children?: ReactNode;
	/** Called when the link is clicked, or when Enter is pressed on it. */
	onClick?: AnchorHTMLAttributes<HTMLAnchorElement>['onClick'];
}

/** Second argument of `SimpleDataTableInteractiveElement(Component, options)` */
export interface SimpleDataTableInteractiveElementOptions {
	/**
	 * Pass `onOpen` and `onClose` to the element, which it calls when its popover opens and
	 * closes, so table keyboard navigation pauses while it is open. Defaults to `true` for
	 * MenuDropdown and `false` for everything else.
	 */
	tracksOpen?: boolean;
}
