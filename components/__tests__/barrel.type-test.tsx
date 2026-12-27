/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// Type-level regression tests for the package root barrel, checked by
// `npm run typecheck`. Each `@ts-expect-error` fails the build if the line
// below it stops erroring.

import {
	Button,
	Combobox,
	Settings,
	SimpleDataTableInteractiveElement,
	SimpleDataTableInteractiveLink,
	Tree,
	cssClasses,
	type ButtonProps,
	type ComboboxProps,
	type GlobalSettings,
	type SettingsAppElement,
	type TooltipPosition,
	type TreeProps,
} from '../index';

// @ts-expect-error 11.0.0 removed the `UtilityIcon` root export; use `Icon`
import { UtilityIcon } from '../index';
// @ts-expect-error 11.0.0 removed the `SLDSUtilityIcon` root export; use `Icon`
import { SLDSUtilityIcon } from '../index';
// @ts-expect-error 11.0.0 removed the `Navigation` root export; use `VerticalNavigation`
import { Navigation } from '../index';
// @ts-expect-error 11.0.0 removed the `SLDSNavigation` root export; use `SLDSVerticalNavigation`
import { SLDSNavigation } from '../index';
// @ts-expect-error 11.0.0 removed the `PopoverTooltip` root export; use `Tooltip`
import { PopoverTooltip } from '../index';
// @ts-expect-error 11.0.0 removed the `SLDSPopoverTooltip` root export; use `SLDSTooltip`
import { SLDSPopoverTooltip } from '../index';

export const removedRootExports = [
	UtilityIcon,
	SLDSUtilityIcon,
	Navigation,
	SLDSNavigation,
	PopoverTooltip,
	SLDSPopoverTooltip,
];

const buttonProps: ButtonProps = { label: 'Save', variant: 'brand' };
export const button = <Button {...buttonProps} />;

export const comboboxEvents: ComboboxProps['events'] = {};
export const treeNodes: TreeProps['nodes'] = [];
export { Combobox, Tree };

// `./tooltip` and `./progress-indicator` both export `TooltipPosition`; the
// barrel resolves the collision explicitly so the name is not dropped.
export const tooltipPosition: TooltipPosition = 'overflowBoundaryElement';

// `Settings` sets the element that `Modal` hides from assistive technology.
// It is a default export, so the barrel exports it by name.
export const setModalAppElement = () => Settings.setAppElement('#mount');
export const setModalAppNode = (node: HTMLElement) =>
	Settings.setAppElement(node);
export const appElement: SettingsAppElement | undefined =
	Settings.getAppElement();
export const globalSettings: GlobalSettings = Settings;

// @ts-expect-error the app element is an element or a selector string
export const numberAppElement = () => Settings.setAppElement(1);

// @ts-expect-error `export type *` must not add runtime values to the barrel
export const mediaObjectClasses = cssClasses;

// `SimpleDataTableInteractiveLink` takes the props of an `a` element, and
// `SimpleDataTableInteractiveElement` keeps the wrapped component's props.
export const interactiveLink = (
	<SimpleDataTableInteractiveLink href="#record" onClick={() => {}}>
		Record
	</SimpleDataTableInteractiveLink>
);
// @ts-expect-error `href` is a string
export const numberHref = <SimpleDataTableInteractiveLink href={1} />;

const InteractiveButton = SimpleDataTableInteractiveElement(Button);
export const interactiveButton = (
	<InteractiveButton label="Edit" variant="brand" />
);
// @ts-expect-error `variant` is one of the Button variants
export const badVariant = <InteractiveButton label="Edit" variant="nope" />;

// Each component entry point exports the types its props use, and the root
// barrel reaches them through `export type * from './<dir>'`.
import type {
	ComboboxOption as EntryComboboxOption,
	ComboboxProps as EntryComboboxProps,
} from '../combobox';
import type {
	SimpleDataTableItem as EntrySimpleDataTableItem,
	SimpleDataTableProps as EntrySimpleDataTableProps,
} from '../simple-data-table';
import type { SplitViewListItem as EntrySplitViewListItem } from '../split-view';
import type { TreeNodeId as EntryTreeNodeId } from '../tree';
import type {
	ComboboxOption,
	SimpleDataTableItem,
	SimpleDataTableProps,
	SplitViewListItem,
	TreeNodeId,
} from '../index';

export const comboboxOption: ComboboxOption = { id: '1', label: 'Acme' };
export const entryComboboxOption: EntryComboboxOption = comboboxOption;
export const entryComboboxSelection: EntryComboboxProps['selection'] = [
	comboboxOption,
];
export const tableItem: SimpleDataTableItem = { id: '1', name: 'Acme' };
export const entryTableItem: EntrySimpleDataTableItem = tableItem;
export const tableItems: SimpleDataTableProps['items'] = [tableItem];
export const entryTableItems: EntrySimpleDataTableProps['items'] = tableItems;
export const splitViewItem: SplitViewListItem = { label: 'Acme' };
export const entrySplitViewItem: EntrySplitViewListItem = splitViewItem;
export const treeNodeId: TreeNodeId = 1;
export const entryTreeNodeId: EntryTreeNodeId = treeNodeId;
