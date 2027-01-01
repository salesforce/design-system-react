/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// Deprecated. 11.0.0 deletes this file. The types are declared in
// `components/menu-dropdown/types`.

import type {
	ListItemLabelProps as MenuListItemLabelProps,
	ListItemProps as MenuListItemProps,
	MenuListIconConfig as MenuListIconConfigType,
	MenuListProps as MenuListPropsType,
} from '../menu-dropdown/types';

/**
 * @deprecated The `components/menu-list/types` subpath is deprecated, and 11.0.0 removes it. Import `ListItemLabelProps` from `components/menu-dropdown`.
 */
export type ListItemLabelProps = MenuListItemLabelProps;

/**
 * @deprecated The `components/menu-list/types` subpath is deprecated, and 11.0.0 removes it. Import `ListItemProps` from `components/menu-dropdown`.
 */
export type ListItemProps = MenuListItemProps;

/**
 * @deprecated The `components/menu-list/types` subpath is deprecated, and 11.0.0 removes it. Use `ListItemProps['leftIcon']` from `components/menu-dropdown`.
 */
export type MenuListIconConfig = MenuListIconConfigType;

/**
 * @deprecated The `components/menu-list/types` subpath is deprecated, and 11.0.0 removes it. Use `MenuDropdown` and `MenuDropdownProps`.
 */
export type MenuListProps = MenuListPropsType;
