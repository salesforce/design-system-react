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
	type ButtonProps,
	type ComboboxProps,
	type SettingsApi,
	type SettingsAppElement,
	type TooltipPosition,
	type TreeProps,
} from '../index';

const buttonProps: ButtonProps = { label: 'Save', variant: 'brand' };
export const button = <Button {...buttonProps} />;

export const comboboxEvents: ComboboxProps['events'] = {};
export const treeNodes: TreeProps['nodes'] = [];
export { Combobox, Tree };

// `./tooltip` and `./progress-indicator` both export `TooltipPosition`; the
// barrel lists it once, so the name is not dropped.
export const tooltipPosition: TooltipPosition = 'overflowBoundaryElement';

// `Settings` sets the element that `Modal` hides from assistive technology.
// It is a default export, so the barrel exports it by name.
export const setModalAppElement = () => Settings.setAppElement('#mount');
export const setModalAppNode = (node: HTMLElement) =>
	Settings.setAppElement(node);
export const appElement: SettingsAppElement | undefined =
	Settings.getAppElement();
export const settingsApi: SettingsApi = Settings;

// @ts-expect-error the app element is an element or a selector string
export const numberAppElement = () => Settings.setAppElement(1);

// The root names each module's types, so it adds no type-only copies of
// their runtime values. Import a value from its component module.
// @ts-expect-error `cssClasses` is a value of `components/media-object`, not a root type
import type { cssClasses as _cssClasses } from '../index';
// @ts-expect-error `SORT_OPTIONS` is a value of `components/split-view/listbox`, not a root type
import type { SORT_OPTIONS as _SORT_OPTIONS } from '../index';
// @ts-expect-error `DIRECTIONS` is a value of `components/utilities/UNSAFE_direction`, not a root type
import type { DIRECTIONS as _DIRECTIONS } from '../index';
// @ts-expect-error `IconSettingsContext` is a value of `components/icon-settings`, not a root type
import type { IconSettingsContext as _IconSettingsContext } from '../index';
// @ts-expect-error `PortalSettingsContext` is a value of `components/portal-settings`, not a root type
import type { PortalSettingsContext as _PortalSettingsContext } from '../index';
// @ts-expect-error `PopoverNubbinPositions` is a value of `components/popover`, not a root type
import type { PopoverNubbinPositions as _PopoverNubbinPositions } from '../index';
// @ts-expect-error `Info` is a value of `components/page-header`, not a root type
import type { Info as _Info } from '../index';
// @ts-expect-error `Title` is a value of `components/page-header`, not a root type
import type { Title as _Title } from '../index';
// @ts-expect-error `DetailRow` is a value of `components/page-header`, not a root type
import type { DetailRow as _DetailRow } from '../index';
// @ts-expect-error `DetailBlock` is a value of `components/page-header`, not a root type
import type { DetailBlock as _DetailBlock } from '../index';
// @ts-expect-error `idSuffixes` is a value of `components/card`, not a root type
import type { idSuffixes as _idSuffixes } from '../index';
// @ts-expect-error `DropdownNubbinPositions` is a value of `components/menu-dropdown`, not a root type
import type { DropdownNubbinPositions as _DropdownNubbinPositions } from '../index';
// @ts-expect-error `ListItem` is a value of `components/menu-dropdown`, not a root type
import type { ListItem as _ListItem } from '../index';
// @ts-expect-error `ListItemLabel` is a value of `components/menu-dropdown`, not a root type
import type { ListItemLabel as _ListItemLabel } from '../index';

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
// barrel exports the same types by name.
import type {
	ComboboxOption as EntryComboboxOption,
	ComboboxProps as EntryComboboxProps,
} from '../combobox';
import type {
	SimpleDataTableItem as EntrySimpleDataTableItem,
	SimpleDataTableProps as EntrySimpleDataTableProps,
	SimpleDataTableRow as EntrySimpleDataTableRow,
} from '../simple-data-table';
import type { SplitViewListItem as EntrySplitViewListItem } from '../split-view';
import type { TreeNodeId as EntryTreeNodeId } from '../tree';
import type {
	ComboboxOption,
	SimpleDataTableItem,
	SimpleDataTableProps,
	SimpleDataTableRow,
	SplitViewListItem,
	TreeNodeId,
} from '../index';

export const comboboxOption: ComboboxOption = { id: '1', label: 'Acme' };
export const entryComboboxOption: EntryComboboxOption = comboboxOption;
export const entryComboboxSelection: EntryComboboxProps['selection'] = [
	comboboxOption,
];
export const tableItem: SimpleDataTableItem = { id: '1' };
export const entryTableItem: EntrySimpleDataTableItem = tableItem;
export const tableRow: SimpleDataTableRow = { id: '1', name: 'Acme' };
export const entryTableRow: EntrySimpleDataTableRow = tableRow;
export const tableItems: SimpleDataTableProps['items'] = [tableRow];
export const entryTableItems: EntrySimpleDataTableProps['items'] = tableItems;
export const splitViewItem: SplitViewListItem = { label: 'Acme' };
export const entrySplitViewItem: EntrySplitViewListItem = splitViewItem;
export const treeNodeId: TreeNodeId = 1;
export const entryTreeNodeId: EntryTreeNodeId = treeNodeId;

// The prefixed type names. 11.0.0 removed the unprefixed aliases.
import type {
	MenuDropdownButtonTriggerInjectedProps,
	MenuDropdownButtonTriggerProps,
	MenuDropdownNubbinPosition,
	VerticalNavigationCategory,
	VerticalNavigationItem,
	VerticalNavigationSelectData,
} from '../index';
// @ts-expect-error 11.0.0 removed `DropdownNubbinPosition`; use `MenuDropdownNubbinPosition`
import type { DropdownNubbinPosition as _DropdownNubbinPosition } from '../menu-dropdown';
// @ts-expect-error 11.0.0 removed `ButtonTriggerProps`; use `MenuDropdownButtonTriggerProps`
import type { ButtonTriggerProps as _ButtonTriggerProps } from '../menu-dropdown/button-trigger';
// @ts-expect-error 11.0.0 removed `ButtonTriggerInjectedProps`; use `MenuDropdownButtonTriggerInjectedProps`
import type { ButtonTriggerInjectedProps as _ButtonTriggerInjectedProps } from '../menu-dropdown/button-trigger';
// @ts-expect-error 11.0.0 removed `NavigationItem`; use `VerticalNavigationItem`
import type { NavigationItem as _NavigationItem } from '../vertical-navigation';
// @ts-expect-error 11.0.0 removed `NavigationCategory`; use `VerticalNavigationCategory`
import type { NavigationCategory as _NavigationCategory } from '../vertical-navigation';
// @ts-expect-error 11.0.0 removed `NavigationSelectData`; use `VerticalNavigationSelectData`
import type { NavigationSelectData as _NavigationSelectData } from '../vertical-navigation';

// The root lists no deprecated type name, because no release shipped one there.
// @ts-expect-error `IconPosition` is deprecated, so the root does not list it
import type { IconPosition as _IconPosition } from '../index';
// @ts-expect-error `TreeSelectData` is deprecated, so the root does not list it
import type { TreeSelectData as _TreeSelectData } from '../index';

// @ts-expect-error 11.0.0 removed the `Datepicker` root export; use `DatePicker`
import { Datepicker } from '../index';
// @ts-expect-error 11.0.0 removed the `SLDSDatepicker` root export; use `SLDSDatePicker`
import { SLDSDatepicker } from '../index';
// @ts-expect-error 11.0.0 removed the `Dropdown` root export; use `MenuDropdown`
import { Dropdown } from '../index';
// @ts-expect-error 11.0.0 removed the `DropdownTrigger` root export; use `MenuDropdownButtonTrigger`
import { DropdownTrigger } from '../index';
// @ts-expect-error 11.0.0 removed the `SLDSDropdownTrigger` root export; use `SLDSMenuDropdownButtonTrigger`
import { SLDSDropdownTrigger } from '../index';
// @ts-expect-error 11.0.0 removed the `Splitview` root export; use `SplitView`
import { Splitview } from '../index';
// @ts-expect-error 11.0.0 removed the `SLDSSplitview` root export; use `SLDSSplitView`
import { SLDSSplitview } from '../index';
// @ts-expect-error 11.0.0 removed the `log` root export; use your own logger
import { log } from '../index';
// @ts-expect-error 11.0.0 removed the PageHeader `Info` export; use `PageHeader`
import { Info } from '../page-header';
// @ts-expect-error 11.0.0 removed the PageHeader `Title` export; use `PageHeader`
import { Title } from '../page-header';
// @ts-expect-error 11.0.0 removed the PageHeader `DetailRow` export; use `PageHeader`
import { DetailRow } from '../page-header';
// @ts-expect-error 11.0.0 removed the PageHeader `DetailBlock` export; use `PageHeader`
import { DetailBlock } from '../page-header';

export const removedRc7Exports = [
	Datepicker,
	SLDSDatepicker,
	Dropdown,
	DropdownTrigger,
	SLDSDropdownTrigger,
	Splitview,
	SLDSSplitview,
	log,
	Info,
	Title,
	DetailRow,
	DetailBlock,
];

export const nubbinPosition: MenuDropdownNubbinPosition = 'top left';
// @ts-expect-error a nubbin position is one of the six positions
export const badNubbinPosition: MenuDropdownNubbinPosition = 'middle';

export const triggerProps: MenuDropdownButtonTriggerProps = { id: 'trigger' };
export const triggerInjectedProps: MenuDropdownButtonTriggerInjectedProps = {};

export const navigationItem: VerticalNavigationItem = { id: '1', label: 'A' };
export const navigationCategory: VerticalNavigationCategory = {
	id: 'c',
	label: 'C',
	items: [navigationItem],
};
export const navigationSelectData: VerticalNavigationSelectData = {
	item: navigationItem,
};
export const badNavigationItem: VerticalNavigationItem = {
	id: '1',
	label: 'A',
	// @ts-expect-error a navigation item has no unknown keys
	badge: 1,
};
