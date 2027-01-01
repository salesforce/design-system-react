/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// Types of the menu list (`components/menu-list/list`, `list-item` and
// `list-item-label`), which `MenuDropdown` renders and re-exports. They are
// declared here, in a public file, because their implementation is in
// `components/utilities/private/menu-list`, which is not an entry point.

import type { ComponentType, MouseEvent, ReactElement, ReactNode } from 'react';

/**
 * Props a menu item passes to its label renderer (`renderLabel` or
 * `labelRenderer`), taken from the menu option.
 */
export interface ListItemLabelProps {
	/** The option's `data`. */
	data?: Record<string, unknown>;
	/** The rendered left icon, or the checkmark in the checkmark variant. */
	icon?: ReactNode;
	/** Index of the item in the menu. */
	index?: number;
	/** Whether the menu uses the inverse color scheme. */
	inverted?: boolean;
	/** Whether the item is selected. */
	isSelected?: boolean;
	/** The option's `label`. Also used as the `title`. */
	label?: string;
	/** Whether the item shows a checkmark when selected. */
	checkmark?: boolean;
	/** The option's `value`. */
	value?: unknown;
}

export interface MenuListIconConfig {
	category?: string;
	name?: string;
}

export interface ListItemProps {
	'aria-disabled'?: boolean;
	className?: unknown[] | Record<string, unknown> | string;
	checkmark?: boolean;
	data?: Record<string, unknown>;
	disabled?: boolean;
	divider?: 'top' | 'bottom';
	groupedBy?: string;
	href?: string;
	id: string;
	index: number;
	inverted?: boolean;
	isSelected?: boolean;
	isCheckmarkVariant?: boolean;
	label?: string;
	labelRenderer?: ComponentType<ListItemLabelProps>;
	/** Called to render the label. Takes precedence over `labelRenderer`. */
	renderLabel?: (props: ListItemLabelProps) => ReactNode;
	leftIcon?: MenuListIconConfig;
	/**
	 * Callback ref that receives the root `<li>` DOM node (or `null` on
	 * unmount). Used by parents that need the list item's DOM element for
	 * keyboard focus/scroll management. A DOM node is forwarded here rather
	 * than attaching a `ref` to this class component, which would yield the
	 * component instance instead of an element.
	 */
	nodeRef?: (node: HTMLLIElement | null) => void;
	onSelect: (index: number, event: MouseEvent) => void;
	rightIcon?: MenuListIconConfig;
	tooltipContent?: ReactNode | string;
	tooltipTemplate?: ReactElement;
	type?: string;
	value?: unknown;
}

export type ListOption = { disabled?: boolean; value?: unknown } & Record<
	string,
	unknown
>;

export interface MenuListProps {
	/**
	 * Determines whether or not to show a checkmark for selected items.
	 */
	checkmark?: boolean;
	/**
	 * CSS classes to be added to `<ul />`.
	 */
	className?: string;
	/**
	 * Used internally to determine the id that will be used for list items.
	 */
	getListItemId?: (index: number) => string;
	/**
	 * Used internally to pass references to the individual menu items back up for focusing / scrolling.
	 */
	itemRefs?: (listItem: HTMLLIElement | null, index: number) => void;
	/**
	 * If provided, this function will be used to render the contents of each menu item.
	 */
	itemRenderer?: ComponentType<ListItemLabelProps>;
	/**
	 * If provided, called to render the contents of each menu item. Takes precedence over `itemRenderer`.
	 */
	renderItemLabel?: (props: ListItemLabelProps) => ReactNode;
	/**
	 * Sets the height of the list based on the numeber of items.
	 */
	length?: null | '5' | '7' | '10' | 5 | 7 | 10;
	/**
	 * Triggered when a list item is selected (via mouse or keyboard).
	 */
	onSelect?: (index: number, event?: MouseEvent) => void;
	/**
	 * An array of items to render in the list.
	 */
	options?: ListOption[];
	/**
	 * The index of the currently selected item in the list.
	 */
	selectedIndex?: number;
	/**
	 * The indices of the currently selected items in the list (multi-select).
	 */
	selectedIndices?: number[];
	/**
	 * Accepts a `Tooltip` component to be used as the template for menu item tooltips that appear via the `tooltipContent` options object attribute.
	 */
	tooltipMenuItem?: ReactElement;
	/**
	 * The id of the element which triggered this list (in a menu context).
	 */
	triggerId?: string;
}
