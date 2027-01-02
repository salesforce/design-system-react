/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// MenuDropdown is now a React 19 compatible functional component
// that handles click outside detection internally without react-onclickoutside

import MenuDropdown from './menu-dropdown';

export default MenuDropdown;
export type {
	MenuDropdownProps,
	MenuDropdownOption,
	MenuDropdownItemOption,
	MenuDropdownHeaderOption,
	MenuDropdownDividerOption,
	MenuDropdownOptionIcon,
	MenuDropdownNubbinPosition,
	MenuDropdownRenderMenuItemData,
	MenuDropdownSelectData,
	MenuDropdownOpenData,
	MenuDropdownOpenEvent,
	MenuDropdownCloseData,
	MenuDropdownCloseEvent,
	MenuDropdownRequestOpenData,
	MenuDropdownRequestCloseData,
	MenuDropdownValue,
	MenuDropdownTriggerProps,
	// Deprecated name; 11.0.0 removes it.
	DropdownNubbinPosition,
} from './menu-dropdown';
export type { TriggerRender } from '../../types/common';
// The props of the `ListItem` and `ListItemLabel` exports below.
export type { ListItemProps, ListItemLabelProps } from './types';
export {
	DropdownNubbinPositions,
	ListItem,
	ListItemLabel,
} from './menu-dropdown';
