/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// Type-level regression tests for the MenuDropdown trigger, the menu-list
// items and the builder-header nav dropdown, checked by `npm run typecheck`.
// Each `@ts-expect-error` fails the build if the line below it stops erroring.

import BuilderHeaderNavDropdown from '../../builder-header/nav-dropdown';
import MenuDropdownButtonTrigger, {
	type MenuDropdownButtonTriggerAssistiveText,
} from '../button-trigger';
import type { ListItemProps, MenuListProps } from '../../menu-list/types';
import type { MenuDropdownOption } from '../index';

export const triggerAssistiveText = (
	<MenuDropdownButtonTrigger assistiveText={{ icon: 'More actions' }} />
);

export const triggerUnknownKey = (
	// @ts-expect-error the trigger passes only `icon` to its Button
	<MenuDropdownButtonTrigger assistiveText={{ unknownKey: 'x' }} />
);

export const assistiveTextIcon: MenuDropdownButtonTriggerAssistiveText = {
	icon: 'More',
};

export const navDropdown = (
	<BuilderHeaderNavDropdown
		assistiveText={{ icon: 'Pages' }}
		iconCategory="utility"
		iconName="page"
		label="Pages"
		options={[{ label: 'Home', value: 'home' }]}
	/>
);

export const navDropdownUnknownKey = (
	<BuilderHeaderNavDropdown
		// @ts-expect-error the nav dropdown reads only `assistiveText.icon`
		assistiveText={{ icon: 'Pages', unknownKey: 'x' }}
		label="Pages"
		options={[{ label: 'Home', value: 'home' }]}
	/>
);

const option: MenuDropdownOption = { label: 'Home', value: 'home' };

export const itemData: ListItemProps['data'] = option;
export const itemValue: ListItemProps['value'] = 'home';
export const itemType: ListItemProps['type'] = 'header';
export const linkType: ListItemProps['type'] = 'link';
export const listOptions: MenuListProps['options'] = [
	option,
	{ type: 'divider' },
];

// @ts-expect-error `data` is the menu option, so its `value` is a string or number
export const itemDataBadValue: ListItemProps['data'] = { value: {} };

// @ts-expect-error `value` is the option value
export const itemObjectValue: ListItemProps['value'] = { id: 1 };

// @ts-expect-error `type` is an option type
export const itemBadType: ListItemProps['type'] = 'section';

// @ts-expect-error options are menu options, with no unknown keys
export const listBadOption: MenuListProps['options'] = [{ label: 'x', foo: 1 }];

// The deprecated `ListOption` alias is the menu option
// eslint-disable-next-line @typescript-eslint/no-deprecated -- checks the deprecated alias
export const listOption: import('../../menu-list/types').ListOption = {
	label: 'One',
	value: 'one',
};
