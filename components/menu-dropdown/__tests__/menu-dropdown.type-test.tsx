/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// Type-level regression tests, checked by `npm run typecheck`. Each
// `@ts-expect-error` fails the build if the line below it stops erroring.

import { useState } from 'react';
import MenuDropdown, {
	ListItem,
	type MenuDropdownOption,
	type MenuDropdownValue,
} from '../index';

export const options: MenuDropdownOption[] = [
	{ label: 'Display As', type: 'header', divider: 'bottom' },
	{
		label: 'Table View',
		value: 'table',
		rightIcon: { category: 'utility', name: 'table' },
	},
	{ type: 'divider' },
	{ label: 'Docs', href: 'https://example.com', type: 'item' },
];

// @ts-expect-error headers are not selectable, so take no `value`
export const headerValue: MenuDropdownOption = {
	label: 'Heading',
	type: 'header',
	value: 'x',
};

// @ts-expect-error dividers have no label
export const dividerLabel: MenuDropdownOption = {
	label: 'Divider',
	type: 'divider',
};

// @ts-expect-error `divider` placement only applies to headers
export const itemDivider: MenuDropdownOption = {
	label: 'Item',
	divider: 'top',
};

export const iconCategory: MenuDropdownOption = {
	label: 'Item',
	// @ts-expect-error icon categories are checked
	leftIcon: { category: 'nope', name: 'table' },
};

// `onSelect` reports the requested next value; the request callbacks take
// (event, data)
export const controlled = (
	<MenuDropdown
		defaultIsOpen
		onRequestClose={(event, data) => [event, data]}
		onRequestOpen={(event, data) => [event, data]}
		onSelect={(event, { value }) => {
			const next: MenuDropdownValue | undefined = value;
			return next;
		}}
		options={options}
		value="table"
	/>
);

export const requestData = (
	<MenuDropdown
		// @ts-expect-error request data has no fields
		onRequestOpen={(event, data: { isOpen: boolean }) => [event, data]}
		options={options}
	/>
);

export const iconButton = (
	<MenuDropdown buttonVariant="icon" iconName="down" options={options} />
);

export const iconButtonWithTrigger = (
	<MenuDropdown
		buttonVariant="icon"
		options={options}
		trigger={<button type="button" />}
	/>
);

export const iconButtonWithoutIcon = (
	// @ts-expect-error an icon button needs `iconName` or a `trigger`
	<MenuDropdown buttonVariant="icon" options={options} />
);

export const numericTabIndex = <MenuDropdown tabIndex={-1} options={options} />;

export const stringTabIndex = (
	// @ts-expect-error `tabIndex` is a number
	<MenuDropdown tabIndex="-1" options={options} />
);

export const bottomWidth = (
	// @ts-expect-error `bottom` is not a width
	<MenuDropdown width="bottom" options={options} />
);

export const nullLength = (
	// @ts-expect-error `length` has no `null`; omit it for the default
	<MenuDropdown length={null} options={options} />
);

// A key that opens the menu calls `onClick` with its keydown event, so a
// handler that only accepts a MouseEvent is rejected.
export const mouseEventOnlyOnClick = (
	<MenuDropdown
		options={options}
		// @ts-expect-error the event can be a KeyboardEvent
		onClick={(event: React.MouseEvent) => event.clientX}
	/>
);

// `multiple` takes an array `value`, and `onSelect` reports an array.
export const MultipleSelection = () => {
	const [values, setValues] = useState<(number | string)[]>(['table']);
	return (
		<MenuDropdown
			multiple
			onSelect={(event, data) => setValues(data.value)}
			options={options}
			value={values}
		/>
	);
};

// Without `multiple`, `onSelect` reports one value (or `undefined`).
export const SingleSelection = () => {
	const [value, setValue] = useState<number | string | undefined>('table');
	return (
		<MenuDropdown
			checkmark
			onSelect={(event, data) => setValue(data.value)}
			options={options}
			value={value}
		/>
	);
};

// A handler typed with the wide `MenuDropdownSelectData` works in both modes.
export const wideHandler = (
	<MenuDropdown
		multiple
		onSelect={(event, data: { value: MenuDropdownValue | undefined }) =>
			data.value
		}
		options={options}
		value={['table']}
	/>
);

export const scalarValueWithMultiple = (
	// @ts-expect-error `multiple` takes an array `value`
	<MenuDropdown multiple options={options} value="table" />
);

export const arrayValueWithoutMultiple = (
	// @ts-expect-error an array `value` needs `multiple`
	<MenuDropdown options={options} value={['table']} />
);

export const arrayHandlerWithoutMultiple = (
	<MenuDropdown
		options={options}
		// @ts-expect-error without `multiple`, `data.value` is not an array
		onSelect={(event, data: { value: string[] }) => data.value}
	/>
);

export const childrenOnly = (
	<MenuDropdown>
		<div>Custom content</div>
	</MenuDropdown>
);

export const optionsAndChildren = (
	<MenuDropdown options={options}>
		<div>Custom content</div>
	</MenuDropdown>
);

// @ts-expect-error the menu needs `options` or `children`
export const noContent = <MenuDropdown label="Menu" />;

// `ListItem` is a function component, so a `ref` doesn't give the class
// instance.
export const listItemRef = (
	<ListItem
		label="One"
		// @ts-expect-error A ref has no instance to resolve to.
		ref={(instance: { getLabel: () => void } | null) => instance}
	/>
);

// @ts-expect-error `ListItem` is a value, not a class type.
export type ListItemInstance = ListItem;
