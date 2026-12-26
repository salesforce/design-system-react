/* eslint-disable max-lines */
/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// # Data Table Component

// Implements the [Data Table design pattern](https://www.lightningdesignsystem.com/components/data-tables) in React.

import React, { type ReactElement, type ReactNode } from 'react';

import classNames from 'classnames';
import assign from 'lodash.assign';
import { dequal as isEqual } from 'dequal';
import memoize from 'memoize-one';
// This component's `checkProps` which issues warnings to developers about properties when in development mode (similar to React's built in development tools)
import checkProps from './check-props';
import componentDoc from './component.json';

import {
	canUseDOM,
	canUseEventListeners,
} from '../../utilities/execution-environment';
// ## Children
import SimpleDataTableCell from './cell';
import SimpleDataTableColumn from './column';
import SimpleDataTableHead from './private/head';
import { inheritRadius } from './private/corner-style';
import SimpleDataTableRow from './private/row';
import SimpleDataTableRowActions from './row-actions';
import TableContext from './private/table-context';
import Mode, { type ModeType } from './private/mode';
import Spinner from '../spinner';

import KEYS from '../../utilities/key-code';
import generateId from '../../utilities/generate-id';
import mapKeyEventCallbacks from '../../utilities/key-callbacks';

import isElementOfType from '../../utilities/is-element-of-type';

import {
	SIMPLE_DATA_TABLE,
	SIMPLE_DATA_TABLE_HEAD,
	SIMPLE_DATA_TABLE_ROW,
} from '../../utilities/constants';

import type {
	SimpleDataTableProps,
	SimpleDataTableItem,
	SimpleDataTableRow as SimpleDataTableDefaultRow,
	SimpleDataTableColumnConfig,
	SimpleDataTableColumnProps,
	SimpleDataTableCellProps,
	SimpleDataTableAssistiveText,
	SimpleDataTableRowActionsProps,
	SimpleDataTableLoadMoreData,
} from './types';

// The main SimpleDataTable component's state.
interface SimpleDataTableState {
	// Currently selected cell
	activeCell: { rowIndex: number; columnIndex: number };
	// Interactive element within a cell that receives focus when in actionable mode
	activeElement: string | null;
	// The table can be in navigation or actionable mode
	mode: ModeType;
	// The table currently has focus
	tableHasFocus: boolean;
	// Allows for keyboard navigation
	allowKeyboardNavigation?: boolean;
}

// Safely get the length of an array, returning 0 for invalid input.
const count = (array: unknown): number =>
	Array.isArray(array) ? array.length : 0;

const defaultProps = {
	assistiveText: {
		actionsHeader: 'Actions',
		columnSort: 'Sort by: ',
		columnSortedAscending: 'Sorted Ascending',
		columnSortedDescending: 'Sorted Descending',
		selectAllRows: 'Select all rows',
		selectRow: 'Select row',
		selectRowGroup: 'Choose a row to select',
		loadingMore: 'Loading more',
	},
	hasMore: false,
	loadMoreOffset: 20,
};

const EMPTY_ITEMS: readonly never[] = [];

const hasId = (item: SimpleDataTableItem) =>
	item.id !== undefined && item.id !== null;

/**
 * Returns a predicate that tells whether an item is in `list`. Items are
 * matched by `id`, so a parent can pass fresh item objects (e.g. from a store)
 * in `selection` or `disabledSelection` and they still match the rows in
 * `items`. Items without an `id` fall back to reference identity.
 */
const createItemMatcher = (list: readonly SimpleDataTableItem[]) => {
	const references = new Set(list);
	const ids = new Set(list.filter(hasId).map((entry) => entry.id));
	return (item: SimpleDataTableItem): boolean =>
		references.has(item) || (hasId(item) && ids.has(item.id));
};

const getAssistiveText = memoize(
	(
		assistiveText: SimpleDataTableAssistiveText | undefined
	): SimpleDataTableAssistiveText => ({
		...defaultProps.assistiveText,
		...assistiveText,
	}),
	isEqual
);

const isPlainObject = (value: unknown): value is Record<string, unknown> => {
	if (value === null || typeof value !== 'object') {
		return false;
	}
	const prototype = Object.getPrototypeOf(value);
	return prototype === Object.prototype || prototype === null;
};

/**
 * Deep equality for the column/row-action memo. React elements are compared
 * by `type`, `key` and `props` only: their dev-mode `_owner` is the owning
 * fiber, which is circular, so a generic deep compare (e.g. `dequal`)
 * overflows the stack as soon as a parent re-renders the table with
 * unchanged children. Anything else that isn't an array or plain object is
 * compared by reference (a miss only recomputes the columns).
 */
const isEqualIgnoringOwner = (a: unknown, b: unknown): boolean => {
	let result = false;
	if (a === b) {
		result = true;
	} else if (React.isValidElement(a) && React.isValidElement(b)) {
		result =
			a.type === b.type &&
			a.key === b.key &&
			isEqualIgnoringOwner(a.props, b.props);
	} else if (Array.isArray(a) && Array.isArray(b)) {
		result =
			a.length === b.length &&
			a.every((value, index) => isEqualIgnoringOwner(value, b[index]));
	} else if (isPlainObject(a) && isPlainObject(b)) {
		const keys = Object.keys(a);
		result =
			keys.length === Object.keys(b).length &&
			keys.every(
				(key) =>
					Object.prototype.hasOwnProperty.call(b, key) &&
					isEqualIgnoringOwner(a[key], b[key])
			);
	}
	return result;
};

const getColumnsAndRowActions = memoize(
	(
		children: ReactNode,
		id: string | undefined,
		fixedHeader: boolean | undefined,
		fixedLayout: boolean | undefined,
		items: readonly SimpleDataTableItem[],
		search: string | undefined
	): {
		columns: SimpleDataTableColumnConfig[];
		RowActions: ReactElement<SimpleDataTableRowActionsProps> | null;
	} => {
		const columns: SimpleDataTableColumnConfig[] = [];
		let RowActions: ReactElement<SimpleDataTableRowActionsProps> | null = null;

		React.Children.forEach(children, (child) => {
			if (
				isElementOfType<SimpleDataTableColumnProps>(
					child,
					SimpleDataTableColumn
				)
			) {
				const { children: columnChildren, ...columnProps } = child.props;
				const props: SimpleDataTableColumnProps = {
					fixedLayout,
					search,
					items,
					...columnProps,
				};
				if (id) {
					props.id = id;
				}

				// Any element child is the column's cell renderer, so custom cells
				// don't need to copy `SimpleDataTableCell`'s `displayName`.
				// An element with a tag name (such as `<span>`) is not a cell renderer.
				let Cell: React.ComponentType<SimpleDataTableCellProps>;
				if (
					React.isValidElement(columnChildren) &&
					typeof columnChildren.type !== 'string'
				) {
					Cell = columnChildren.type;
					assign(props, columnChildren.props);
				} else {
					Cell = SimpleDataTableCell;
				}

				columns.push({ Cell, props });
			} else if (
				isElementOfType<SimpleDataTableRowActionsProps>(
					child,
					SimpleDataTableRowActions
				)
			) {
				const { dropdown } = child.props;
				// A fixed header scrolls the body, so the menu needs to escape it,
				// unless the dropdown sets its own `menuPosition`.
				RowActions = React.cloneElement(child, {
					dropdown:
						dropdown && fixedHeader && dropdown.props.menuPosition === undefined
							? React.cloneElement(dropdown, {
									menuPosition: 'overflowBoundaryElement',
								})
							: dropdown,
				});
			}
		});
		return { columns, RowActions };
	},
	isEqualIgnoringOwner
);

// The table. `SimpleDataTable` wraps it, so the class stays private.
class SimpleDataTableClass<
	T extends SimpleDataTableItem = SimpleDataTableDefaultRow,
> extends React.Component<SimpleDataTableProps<T>, SimpleDataTableState> {
	// ### Display Name
	// Always use the canonical component name as the React display name.
	static displayName = SIMPLE_DATA_TABLE;

	static defaultProps = defaultProps;

	generatedId: string;

	headerRefs: {
		action: (HTMLElement | null)[];
		column: (HTMLElement | null)[];
		select: (HTMLElement | null)[];
	};

	scrollerRef: HTMLElement | null;

	resizeObserver?: ResizeObserver;

	// Map of cells to interactive elements within that cell. Read it with
	// `getInteractiveElements`, which starts a new map when `items` changes.
	interactiveElements: Record<number, Record<number, string[]>>;

	// The `items` the `interactiveElements` map was built for
	interactiveElementsItems?: SimpleDataTableProps<T>['items'];

	tableRef?: HTMLTableElement | null;

	constructor(props: SimpleDataTableProps<T>) {
		super(props);
		this.generatedId = generateId();
		this.headerRefs = {
			action: [],
			column: [],
			select: [],
		};
		this.scrollerRef = null;
		this.state = {
			// Currently selected cell
			activeCell: {
				rowIndex: 1,
				columnIndex: this.props.selectRows ? 1 : 0,
			},
			// Interactive element within a cell that receives focus when in actionable mode
			activeElement: null,
			// The table can be in navigation or actionable mode
			mode: Mode.NAVIGATION,
			// The table currently has focus
			tableHasFocus: false,
			// Allows for keyboard navigation. This is useful for temporarily disabling keyboard navigation
			// when another component requires its own focus behavior (e.g. menu dropdown).
			allowKeyboardNavigation: props.keyboardNavigation,
		};
		// Map of cells to interactive elements within that cell
		this.interactiveElements = {};
		this.changeActiveCell = this.changeActiveCell.bind(this);
		this.changeActiveElement = this.changeActiveElement.bind(this);
		this.handleKeyDown = this.handleKeyDown.bind(this);
		this.registerInteractiveElement =
			this.registerInteractiveElement.bind(this);

		// `checkProps` issues warnings to developers about properties (similar to React's built in development tools)
		checkProps(SIMPLE_DATA_TABLE, props, componentDoc);
	}

	componentDidMount() {
		if (this.props.fixedHeader) {
			this.toggleFixedHeaderListeners(true);
			this.resizeFixedHeaders();
		}
	}

	componentDidUpdate(
		_prevProps: SimpleDataTableProps<T>,
		prevState: SimpleDataTableState
	) {
		if (this.props.fixedHeader) {
			this.resizeFixedHeaders();
			// If the first page of results isn't enough to allow the user to scroll it causes
			// the user to get into a state where they cannot load the second page.
			// Simulating a scroll here will ensure that enough rows are loaded to enable scrolling
			this.loadMoreIfNeeded(undefined);
		}

		if (
			this.state.allowKeyboardNavigation &&
			!prevState.allowKeyboardNavigation
		) {
			// When re-enabling keyboard navigation (e.g. when a dropdown closes), mark that
			// focus has returned to the table. This must wait until after `allowKeyboardNavigation`
			// is set in `onClose` because the callback could focus the incorrect element (e.g. dropdown
			// trigger) when it executes.
			// eslint-disable-next-line react/no-did-update-set-state
			this.setState({ tableHasFocus: true });
		}
	}

	componentWillUnmount() {
		this.toggleFixedHeaderListeners(false);
	}

	getId() {
		return this.props.id || this.generatedId;
	}

	getFirstInteractiveElement(
		rowIndex: number,
		columnIndex: number
	): string | null {
		const interactiveElements = this.getInteractiveElements();
		if (
			this.state.mode === Mode.ACTIONABLE &&
			interactiveElements[rowIndex] &&
			interactiveElements[rowIndex][columnIndex]
		) {
			return interactiveElements[rowIndex][columnIndex][0];
		}
		return null;
	}

	getTableContext = memoize(
		(
			state: SimpleDataTableState,
			isKeyboardNavigation: boolean | undefined,
			isGrid: boolean
		) => ({
			isGrid,
			activeCell: state.activeCell,
			activeElement: state.activeElement,
			mode: state.mode,
			tableHasFocus: state.tableHasFocus,
			changeActiveCell: this.changeActiveCell,
			changeActiveElement: this.changeActiveElement,
			handleKeyDown: this.handleKeyDown,
			registerInteractiveElement: this.registerInteractiveElement,
			allowKeyboardNavigation: state.allowKeyboardNavigation ?? false,
			setAllowKeyboardNavigation: (allowKeyboardNavigation: boolean) => {
				if (isKeyboardNavigation) {
					this.setState({ allowKeyboardNavigation });
				}
			},
		})
	);

	// Memoized per list so the `id` lookups are only rebuilt when the
	// `selection` or `disabledSelection` prop changes.
	getSelectionMatcher = memoize(createItemMatcher);

	getDisabledSelectionMatcher = memoize(createItemMatcher);

	// Selection is controlled: the table never stores it. Both handlers report
	// the requested next selection, computed from the `selection` prop, and
	// leave rendering to the parent's next `selection`.
	requestSelection = (event: React.SyntheticEvent, selection: T[]) => {
		if (typeof this.props.onRowChange === 'function') {
			this.props.onRowChange(event, { selection });
		}
	};

	handleToggleAll = (
		e: React.SyntheticEvent,
		{ checked }: { checked: boolean }
	) => {
		const selection: readonly T[] = this.props.selection ?? EMPTY_ITEMS;
		const isDisabled = this.getDisabledSelectionMatcher(
			this.props.disabledSelection ?? EMPTY_ITEMS
		);
		// Selected rows whose selection is disabled keep their state.
		const selectedDisabledItems = selection.filter(isDisabled);
		const enabledItems = this.props.items.filter((item) => !isDisabled(item));

		const newSelection = (
			checked
				? [...enabledItems, ...selectedDisabledItems]
				: selectedDisabledItems
		).filter((item) => item.type !== 'header-row');

		this.requestSelection(e, newSelection);
	};

	handleRowToggle = (item: T, selected: boolean, e: React.SyntheticEvent) => {
		const selection: readonly T[] = this.props.selection ?? EMPTY_ITEMS;
		let newSelection: T[];

		if (selected) {
			newSelection =
				this.props.selectRows === 'radio' ? [item] : [...selection, item];
		} else {
			const isToggledItem = createItemMatcher([item]);
			newSelection = selection.filter((entry) => !isToggledItem(entry));
		}

		this.requestSelection(e, newSelection);
	};

	resizeFixedHeaders = (event?: Event) => {
		const headerRefs = [
			...this.headerRefs.select,
			...this.headerRefs.column,
			...this.headerRefs.action,
		];

		if (this.props.onFixedHeaderResize) {
			this.props.onFixedHeaderResize(event, {
				headerRefs: headerRefs.filter((headerRef): headerRef is HTMLElement =>
					Boolean(headerRef)
				),
				scrollerRef: this.scrollerRef,
			});
		} else if (headerRefs.length > 0) {
			let documentScrollLeft = 0;

			if (canUseDOM) {
				documentScrollLeft = document.documentElement.scrollLeft;
			}

			headerRefs.forEach((column) => {
				if (column && canUseDOM) {
					const columnLeft =
						column.getBoundingClientRect().left + documentScrollLeft;
					let wrapperLeft = 0;

					if (this.scrollerRef) {
						wrapperLeft =
							this.scrollerRef.getBoundingClientRect().left +
							documentScrollLeft;
					}

					const cellFixed = column.querySelector('.slds-cell-fixed');

					if (cellFixed instanceof HTMLElement) {
						cellFixed.style.left = `${columnLeft - wrapperLeft}px`;
						cellFixed.style.width = `${column.offsetWidth}px`;
					}
				}
			});
		}
	};

	loadMoreIfNeeded = (
		event: Event | undefined,
		fallbackTrigger: SimpleDataTableLoadMoreData['trigger'] = 'update'
	) => {
		if (this.props.hasMore && this.props.onLoadMore && this.scrollerRef) {
			const { scrollTop, offsetHeight, scrollHeight } = this.scrollerRef;
			if (
				scrollTop + offsetHeight >
				scrollHeight - (this.props.loadMoreOffset ?? 0)
			) {
				let trigger = fallbackTrigger;
				if (event?.type === 'scroll' || event?.type === 'resize') {
					trigger = event.type;
				}
				this.props.onLoadMore(event, { trigger });
			}
		}
	};

	toggleFixedHeaderListeners = (attach: boolean) => {
		if (this.props.onToggleFixedHeaderListeners) {
			this.props.onToggleFixedHeaderListeners(
				{},
				{
					attach,
					resizeHandler: this.resizeFixedHeaders,
					scrollerRef: this.scrollerRef,
				}
			);
		} else {
			const method = attach ? 'addEventListener' : 'removeEventListener';
			if (typeof ResizeObserver !== 'undefined') {
				// Track the scroller and table rather than the window, so headers
				// also follow container resizes that leave the window alone.
				this.resizeObserver?.disconnect();
				this.resizeObserver = undefined;
				if (attach) {
					this.resizeObserver = new ResizeObserver(() => {
						this.resizeFixedHeaders();
						this.loadMoreIfNeeded(undefined, 'resize');
					});
					if (this.scrollerRef) {
						this.resizeObserver.observe(this.scrollerRef);
					}
					if (this.tableRef) {
						this.resizeObserver.observe(this.tableRef);
					}
				}
			} else if (canUseEventListeners) {
				window[method]('resize', this.resizeFixedHeaders);
				window[method]('resize', this.loadMoreIfNeeded);
			}
			if (canUseEventListeners && this.scrollerRef) {
				this.scrollerRef[method]('scroll', this.resizeFixedHeaders);
				this.scrollerRef[method]('scroll', this.loadMoreIfNeeded);
			}
		}
	};

	// Interactive elements register while they render, so the map is keyed on
	// `items` instead of being cleared in a lifecycle: the first read or
	// registration after `items` changes starts a new map. This is safe when
	// StrictMode renders twice, and needs no `UNSAFE_componentWillUpdate`.
	getInteractiveElements() {
		if (this.interactiveElementsItems !== this.props.items) {
			this.interactiveElementsItems = this.props.items;
			this.interactiveElements = {};
		}
		return this.interactiveElements;
	}

	changeActiveCell(rowIndex: number, columnIndex: number) {
		this.setState({
			tableHasFocus: true,
			activeCell: { rowIndex, columnIndex },
		});
	}

	changeActiveElement(activeElement: string | null) {
		this.setState({ activeElement, mode: Mode.ACTIONABLE });
	}

	handleKeyDown(event: React.KeyboardEvent) {
		mapKeyEventCallbacks(event, {
			callbacks: {
				[KEYS.UP]: { callback: () => this.handleKeyDownUp() },
				[KEYS.DOWN]: { callback: () => this.handleKeyDownDown() },
				[KEYS.LEFT]: { callback: () => this.handleKeyDownLeft() },
				[KEYS.RIGHT]: { callback: () => this.handleKeyDownRight() },
				[KEYS.ENTER]: { callback: () => this.handleKeyDownEnter() },
				[KEYS.ESCAPE]: { callback: () => this.handleKeyDownEscape() },
				[KEYS.TAB]:
					this.state.mode === Mode.ACTIONABLE
						? {
								callback: (evt: React.KeyboardEvent) =>
									this.handleKeyTabPress(evt),
							}
						: null,
			},
		});
	}

	handleKeyDownUp() {
		const newRowIndex = Math.max(this.state.activeCell.rowIndex - 1, 0);
		const activeElement = this.getFirstInteractiveElement(
			newRowIndex,
			this.state.activeCell.columnIndex
		);
		if (newRowIndex !== this.state.activeCell.rowIndex) {
			this.setState((prevState) => ({
				activeCell: {
					rowIndex: newRowIndex,
					columnIndex: prevState.activeCell.columnIndex,
				},
				activeElement,
			}));
		}
	}

	handleKeyDownDown() {
		const newRowIndex = Math.min(
			this.state.activeCell.rowIndex + 1,
			this.props.items.length
		);
		const activeElement = this.getFirstInteractiveElement(
			newRowIndex,
			this.state.activeCell.columnIndex
		);
		if (newRowIndex !== this.state.activeCell.rowIndex) {
			this.setState((prevState) => ({
				activeCell: {
					rowIndex: newRowIndex,
					columnIndex: prevState.activeCell.columnIndex,
				},
				activeElement,
			}));
		}
	}

	handleKeyDownLeft() {
		const newColumnIndex = Math.max(this.state.activeCell.columnIndex - 1, 0);
		const activeElement = this.getFirstInteractiveElement(
			this.state.activeCell.rowIndex,
			newColumnIndex
		);
		if (newColumnIndex !== this.state.activeCell.columnIndex) {
			this.setState((prevState) => ({
				activeCell: {
					rowIndex: prevState.activeCell.rowIndex,
					columnIndex: newColumnIndex,
				},
				activeElement,
			}));
		}
	}

	// Columns plus the row actions cell. Counts parsed children, so
	// conditional (`false`/`null`) children don't count as columns.
	getCellCount() {
		const { columns, RowActions } = getColumnsAndRowActions(
			this.props.children,
			this.props.id,
			this.props.fixedHeader,
			this.props.fixedLayout,
			this.props.items,
			this.props.search
		);
		return columns.length + (RowActions ? 1 : 0);
	}

	handleKeyDownRight() {
		const newColumnIndex = Math.min(
			this.state.activeCell.columnIndex + 1,
			this.getCellCount() - (this.props.selectRows ? 0 : 1)
		);
		const activeElement = this.getFirstInteractiveElement(
			this.state.activeCell.rowIndex,
			newColumnIndex
		);
		if (newColumnIndex !== this.state.activeCell.columnIndex) {
			this.setState((prevState) => ({
				activeCell: {
					rowIndex: prevState.activeCell.rowIndex,
					columnIndex: newColumnIndex,
				},
				activeElement,
			}));
		}
	}

	handleKeyDownEnter() {
		if (this.state.mode === Mode.NAVIGATION) {
			const { rowIndex, columnIndex } = this.state.activeCell;
			const interactiveElements = this.getInteractiveElements();
			let activeElement: string | null = null;
			if (
				interactiveElements[rowIndex] &&
				interactiveElements[rowIndex][columnIndex]
			) {
				[activeElement] = interactiveElements[rowIndex][columnIndex];
			}
			this.setState({
				mode: Mode.ACTIONABLE,
				activeElement,
			});
		}
	}

	handleKeyDownEscape() {
		if (this.state.mode === Mode.ACTIONABLE) {
			this.setState({
				mode: Mode.NAVIGATION,
				activeElement: null,
			});
		}
	}

	moveNext(event: React.KeyboardEvent, rowIndex: number, columnIndex: number) {
		const headers = [
			...this.headerRefs.select,
			...this.headerRefs.column,
			...this.headerRefs.action,
		];
		let newRowIndex;
		let newColumnIndex;

		if (event.shiftKey) {
			if (columnIndex - 1 >= 0) {
				newColumnIndex = columnIndex - 1;
				newRowIndex = rowIndex;
			} else {
				if (rowIndex > 0) newRowIndex = rowIndex - 1;
				else newRowIndex = this.props.items.length;

				newColumnIndex = headers.length - 1;
			}
		} else if (columnIndex + 1 < headers.length) {
			newColumnIndex = columnIndex + 1;
			newRowIndex = rowIndex;
		} else {
			if (rowIndex < this.props.items.length) newRowIndex = rowIndex + 1;
			else newRowIndex = 0;

			newColumnIndex = 0;
		}

		this.changeActiveCell(newRowIndex, newColumnIndex);
	}

	handleNextActionable(event: React.KeyboardEvent): string | null {
		const { rowIndex, columnIndex } = this.state.activeCell;
		const currentActiveElement = this.state.activeElement;
		const interactiveElements = this.getInteractiveElements();
		const rowActiveElements =
			interactiveElements[rowIndex] &&
			interactiveElements[rowIndex][columnIndex]
				? interactiveElements[rowIndex][columnIndex]
				: null;

		if (rowActiveElements) {
			if (currentActiveElement) {
				const index = rowActiveElements.indexOf(currentActiveElement);

				if (event.shiftKey) {
					return index > 0 ? rowActiveElements[index - 1] : null;
				}
				return index < rowActiveElements.length - 1
					? rowActiveElements[index + 1]
					: null;
			}
			return !event.shiftKey
				? rowActiveElements[0]
				: rowActiveElements[rowActiveElements.length - 1];
		}
		return null;
	}

	handleKeyTabPress(event: React.KeyboardEvent) {
		const { rowIndex, columnIndex } = this.state.activeCell;

		if (this.state.mode === Mode.ACTIONABLE) {
			const nextActionable = this.handleNextActionable(event);

			if (nextActionable) {
				this.setState({ activeElement: nextActionable });
			} else if (rowIndex === 0) {
				const headers = [
					...this.headerRefs.select,
					...this.headerRefs.column,
					...this.headerRefs.action,
				];
				let newIndex = 0;

				if (!event.shiftKey)
					newIndex = columnIndex + 1 < headers.length ? columnIndex + 1 : 0;
				else
					newIndex =
						columnIndex - 1 >= 0 ? columnIndex - 1 : headers.length - 1;
				this.setState({
					mode: Mode.ACTIONABLE,
					activeElement: null,
				});

				// eslint-disable-next-line no-param-reassign
				headers.forEach((header, index) => {
					if (!header) return;
					if (index === newIndex) {
						// eslint-disable-next-line no-param-reassign
						header.tabIndex = 0;
						header.focus();
						// eslint-disable-next-line no-param-reassign
					} else header.tabIndex = -1;
				});
			} else {
				this.moveNext(event, rowIndex, columnIndex);
				this.setState({
					mode: Mode.ACTIONABLE,
					activeElement: null,
				});
			}
		}
	}

	registerInteractiveElement(
		rowIndex: number,
		columnIndex: number,
		elementId: string
	) {
		const interactiveElements = this.getInteractiveElements();
		if (!interactiveElements[rowIndex]) {
			interactiveElements[rowIndex] = {};
		}
		const existingElements = interactiveElements[rowIndex][columnIndex] || [];

		if (!existingElements.includes(elementId)) {
			interactiveElements[rowIndex][columnIndex] = [
				...existingElements,
				elementId,
			];
		}
	}

	// ### Render
	render() {
		const ariaProps: { 'aria-multiselectable'?: 'true' } = {};
		const numHeaderRows = 1;
		const isItemSelected = this.getSelectionMatcher(
			this.props.selection ?? EMPTY_ITEMS
		);
		const isItemDisabled = this.getDisabledSelectionMatcher(
			this.props.disabledSelection ?? EMPTY_ITEMS
		);
		const numRows = count(this.props.items);
		// Rows the select-all checkbox controls, and how many of them are selected
		const selectableItems = this.props.items.filter(
			(item) => item.type !== 'header-row' && !isItemDisabled(item)
		);
		const numNonHeaderRows = selectableItems.length;
		const numSelected = selectableItems.filter(isItemSelected).length;
		const canSelectRows =
			this.props.selectRows && numNonHeaderRows > 0
				? this.props.selectRows
				: false;
		const allSelected = canSelectRows && numNonHeaderRows === numSelected;
		const indeterminateSelected =
			canSelectRows && numNonHeaderRows !== numSelected && numSelected !== 0;

		const { columns, RowActions } = getColumnsAndRowActions(
			this.props.children,
			this.props.id,
			this.props.fixedHeader,
			this.props.fixedLayout,
			this.props.items,
			this.props.search
		);

		const assistiveText = getAssistiveText(this.props.assistiveText);

		if (this.props.selectRows && this.props.selectRows !== 'radio') {
			ariaProps['aria-multiselectable'] = 'true';
		}

		// This guarantees there are never any old header references if props change
		this.headerRefs = {
			action: RowActions ? this.headerRefs.action : [],
			column: this.headerRefs.column.slice(0, columns.length),
			select: canSelectRows ? this.headerRefs.select : [],
		};

		// Arrow-key cell navigation only runs with both props, so only then is
		// the table a grid.
		const isGrid = Boolean(
			this.props.fixedLayout && this.props.keyboardNavigation
		);

		let component = (
			<React.Fragment>
				<TableContext.Provider
					value={this.getTableContext(
						this.state,
						this.props.keyboardNavigation,
						isGrid
					)}
				>
					<table
						{...ariaProps}
						className={classNames(
							'slds-table',
							{
								'slds-table_fixed-layout': this.props.fixedLayout,
								'slds-table_header-fixed': this.props.fixedHeader,
								// Not vestigial: SLDS uses it to zero the `thead th` padding,
								// which `.slds-th__action` then supplies.
								'slds-table_resizable-cols': this.props.fixedLayout,
								'slds-table_bordered': !this.props.unborderedRow,
								'slds-table_cell-buffer':
									!this.props.fixedLayout && !this.props.unbufferedCell,
								'slds-max-medium-table_stacked': this.props.stacked,
								'slds-max-medium-table_stacked-horizontal':
									this.props.stackedHorizontal,
								'slds-table_striped': this.props.striped,
								'slds-table_col-bordered': this.props.columnBordered,
								'slds-no-row-hover': this.props.noRowHover,
							},
							this.props.className
						)}
						id={this.getId()}
						ref={(node) => {
							if (node) {
								this.tableRef = node;
							}
						}}
						role={isGrid ? 'grid' : undefined}
						onBlur={(event) => {
							if (
								this.tableRef &&
								!(
									event.relatedTarget instanceof Node &&
									this.tableRef.contains(event.relatedTarget)
								)
							) {
								this.setState({
									tableHasFocus: false,
									mode: Mode.NAVIGATION,
									activeElement: null,
								});
							}
						}}
						style={this.props.style}
					>
						<SimpleDataTableHead
							assistiveText={assistiveText}
							allSelected={allSelected}
							fixedHeader={this.props.fixedHeader}
							fixedLayout={this.props.fixedLayout}
							headerRefs={(ref, index) => {
								if (index === 'action' || index === 'select') {
									if (ref) {
										this.headerRefs[index][0] = ref;
									} else {
										this.headerRefs[index] = [];
									}
								} else {
									this.headerRefs.column[index] = ref;
								}
							}}
							isHidden={this.props.isHeadless}
							isOnlyRow={numRows === 0}
							indeterminateSelected={indeterminateSelected}
							canSelectRows={canSelectRows}
							columns={columns}
							id={`${this.getId()}-${SIMPLE_DATA_TABLE_HEAD}`}
							onToggleAll={this.handleToggleAll}
							onSort={this.props.onSort}
							showRowActions={!!RowActions}
						/>
						<tbody style={inheritRadius}>
							{numRows > 0
								? this.props.items.map((item, index) => {
										const rowId =
											this.getId() && item.id
												? `${this.getId()}-${SIMPLE_DATA_TABLE_ROW}-${item.id}`
												: generateId();
										if (item.type === 'header-row') {
											const subHeadingRowData = {
												assistiveText,
												classNameRow: item.classNameRow,
												columns,
												id: rowId,
												tableId: this.getId(),
												item,
											};
											if (this.props.renderSubHeadingRow) {
												return (
													<React.Fragment key={rowId}>
														{this.props.renderSubHeadingRow(subHeadingRowData)}
													</React.Fragment>
												);
											}
											if (this.props.onRenderSubHeadingRow) {
												return this.props.onRenderSubHeadingRow({
													...subHeadingRowData,
													key: rowId,
												});
											}
										}
										return (
											<SimpleDataTableRow
												assistiveText={assistiveText}
												canSelectRows={canSelectRows}
												className={item.classNameRow}
												columns={columns}
												fixedLayout={this.props.fixedLayout}
												id={rowId}
												index={index}
												item={item}
												key={rowId}
												onToggle={this.handleRowToggle}
												isSelected={isItemSelected(item)}
												isDisabled={isItemDisabled(item)}
												rowActions={RowActions}
												tableId={this.getId()}
												rowIndex={index + numHeaderRows}
												isFirstRow={this.props.isHeadless && index === 0}
												isLastRow={index === numRows - 1}
											/>
										);
									})
								: // Someday this should be an element to render when the table is empty
									null}
						</tbody>
					</table>
				</TableContext.Provider>
				{this.props.fixedHeader && this.props.hasMore && (
					<div className="slds-is-relative slds-p-around_large">
						<Spinner
							assistiveText={{ label: this.props.assistiveText?.loadingMore }}
							hasContainer={false}
							size="small"
							variant="brand"
						/>
					</div>
				)}
			</React.Fragment>
		);

		if (this.props.fixedHeader) {
			const border =
				'1px solid var(--slds-g-color-border-1, rgb(221, 219, 218))';
			const styles: React.CSSProperties = {
				borderTop: border,
				height: '100%',
			};

			if (this.props.joined) {
				styles.borderBottom = border;
				styles.borderLeft = border;
				styles.borderRight = border;
				styles.borderTop = 'none';
				styles.borderRadius =
					'0 0 var(--slds-g-radius-border-2, 0.25rem) var(--slds-g-radius-border-2, 0.25rem)';
			}

			const fixedScrollerStyle: React.CSSProperties = {
				height: '100%',
				overflow: 'auto',
			};

			component = (
				<div
					className="slds-table_header-fixed_container"
					style={styles}
					onScroll={(e) => {
						const container = e.currentTarget;
						const containerScrollLeft = container.scrollLeft;

						if (containerScrollLeft > 0) {
							container.scrollLeft = 0;
							if (this.scrollerRef) {
								this.scrollerRef.scrollLeft = containerScrollLeft;
							}
						}
					}}
				>
					<div
						className="slds-table_header-fixed_scroller"
						ref={(ref) => {
							this.scrollerRef = ref;
						}}
						style={fixedScrollerStyle}
					>
						{component}
					</div>
				</div>
			);
		}

		return component;
	}
}

/**
 * SimpleDataTables support the display of structured data in rows and columns with an HTML table. To sort, filter or paginate the table, simply update the data passed in the items to the table and it will re-render itself appropriately. The table will throw a sort event as needed, and helper components for paging and filtering are coming soon.
 *
 * NOTE: for horizontal scrolling with `fixedHeader`-enabled SimpleDataTables, see the `style` property description
 */
const SimpleDataTable: (<
	T extends SimpleDataTableItem = SimpleDataTableDefaultRow,
>(
	props: SimpleDataTableProps<T>
) => React.JSX.Element) & { displayName?: string } = <
	T extends SimpleDataTableItem,
>({
	// React 19 passes a consumer `ref` in `props`. Leave it out, so that a `ref`
	// doesn't get the class instance.
	ref: _ref,
	...props
}: SimpleDataTableProps<T> & { ref?: unknown }) => (
	<SimpleDataTableClass {...props} />
);
SimpleDataTable.displayName = SIMPLE_DATA_TABLE;

export default SimpleDataTable;

// The public types. `./cell` and `./highlight-cell` export the cell props, and
// the head, row and context types are private.
export type {
	SimpleDataTableItem,
	SimpleDataTableRow,
	SimpleDataTableSelection,
	SimpleDataTableColumnConfig,
	SimpleDataTableAssistiveText,
	SimpleDataTableSortData,
	SimpleDataTableLoadMoreData,
	SimpleDataTableRowActionData,
	SimpleDataTableRowChangeData,
	SimpleDataTableToggleAllData,
	SimpleDataTableRenderSubHeadingRowData,
	SimpleDataTableRowChangeHandler,
	SimpleDataTableSelectableProps,
	SimpleDataTableNonSelectableProps,
	SimpleDataTableBaseProps,
	SimpleDataTableProps,
	SimpleDataTableColumnProps,
	SimpleDataTableRowActionsProps,
	SimpleDataTableInteractiveElementProps,
	SimpleDataTableInteractiveLinkProps,
	SimpleDataTableInteractiveElementOptions,
} from './types';
