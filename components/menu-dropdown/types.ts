/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// Types of the menu list that `MenuDropdown` renders. Its implementation is in
// `components/utilities/private/menu-list`, but public types must be declared
// in a public file, so they are here. `components/menu-dropdown` exports
// `ListItemProps` and `ListItemLabelProps` with `ListItem` and `ListItemLabel`.
// The deprecated `components/menu-list/types` has an alias of each type until
// 11.0.0 removes it. Then no public type uses `MenuListProps`, and it can move
// to the private folder.

import type { ComponentType, MouseEvent, ReactElement, ReactNode } from 'react';
import type { ClassNameValue, IconCategory } from '../../types/common';
import type { MenuDropdownOption } from './menu-dropdown';

/**
 * Props a menu item passes to its label renderer (`renderLabel` or
 * `labelRenderer`), taken from the menu option.
 */
export interface ListItemLabelProps {
	/** The menu option. */
	data?: MenuDropdownOption;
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
	value?: MenuDropdownOption['value'] | null;
}

export interface MenuListIconConfig {
	category?: IconCategory;
	name?: string;
}

export interface ListItemProps {
	/** Sets `aria-disabled` on the item's link. */
	'aria-disabled'?: boolean;
	/** Classes on the root `<li>`. */
	className?: ClassNameValue;
	/** Renders the link as a `menuitemcheckbox`, checked when `isSelected` is set. */
	checkmark?: boolean;
	/** The option the item renders. Passed to the label renderer. Defaults to `{}`. */
	data?: MenuDropdownOption;
	/** Stops a click from calling `onSelect`. */
	disabled?: boolean;
	/** For a `header` item, adds space and a divider above (`top`) or below (`bottom`). */
	divider?: 'top' | 'bottom';
	/** Assistive text after the label that names the item's group. */
	groupedBy?: string;
	/** The link's `href`. Defaults to `'#'`. A click on `'#'` does not follow the link. */
	href?: string;
	/** The `<li>` `id`. The tooltip `id` is `${id}-tooltip`. */
	id: string;
	/** The item's position in the menu. Passed to `onSelect` and set as `data-index`. */
	index: number;
	/** Passed to the label renderer for an inverse menu. Defaults to `false`. */
	inverted?: boolean;
	/** Adds `slds-is-selected` and checks a `checkmark` item. Defaults to `false`. */
	isSelected?: boolean;
	/** Shows a check icon before the label (`slds-icon_selected` shows it when selected). */
	isCheckmarkVariant?: boolean;
	/** The item text. Defaults to `''`. */
	label?: string;
	/** The component that renders the label. Defaults to the menu-list `ListItemLabel`. */
	labelRenderer?: ComponentType<ListItemLabelProps>;
	/** Called to render the label. Takes precedence over `labelRenderer`. */
	renderLabel?: (props: ListItemLabelProps) => ReactNode;
	/** The `x-small` icon before the label: `{ category, name }`. */
	leftIcon?: MenuListIconConfig;
	/**
	 * Callback ref that receives the root `<li>` DOM node (or `null` on
	 * unmount). Used by parents that need the list item's DOM element for
	 * keyboard focus/scroll management. A `ref` on `ListItem` gets nothing.
	 */
	nodeRef?: (node: HTMLLIElement | null) => void;
	/** Called as `onSelect(index, event)` when the item is clicked and not `disabled`. */
	onSelect: (index: number, event: MouseEvent) => void;
	/** The `x-small` icon after the label: `{ category, name }`. */
	rightIcon?: MenuListIconConfig;
	/** The tooltip text. Shown on hover and focus when `tooltipTemplate` is also set. */
	tooltipContent?: ReactNode | string;
	/** A `Tooltip` element that `tooltipContent` is rendered in. */
	tooltipTemplate?: ReactElement;
	/**
	 * `header` renders a group heading, `divider` a separator, and `link` a link that a
	 * click follows when `href` is not `'#'`. Other values render a menu item.
	 */
	type?: MenuDropdownOption['type'] | 'link';
	/** The option value. Passed to the label renderer. Defaults to `null`. */
	value?: MenuDropdownOption['value'] | null;
}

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
	options?: MenuDropdownOption[];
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
