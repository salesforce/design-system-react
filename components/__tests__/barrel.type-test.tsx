/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// Type-level regression tests for the package root barrel, checked by
// `npm run typecheck`. Each `@ts-expect-error` fails the build if the line
// below it stops erroring.

import {
	Button,
	Combobox,
	Settings,
	Tree,
	cssClasses,
	type ButtonProps,
	type ComboboxProps,
	type GlobalSettings,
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
