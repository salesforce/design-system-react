/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// Type-level regression tests for the `className` props that took
// `unknown[] | Record<string, unknown> | string`. They take `ClassNameValue`,
// the argument that `classnames` accepts. Checked by `npm run typecheck`. Each
// `@ts-expect-error` fails the build if the line below it stops erroring.

import type {
	AlertContainerProps,
	ButtonIconProps,
	ClassNameValue,
	FileProps,
	MoreFilesProps,
	PageHeaderControlProps,
	PageHeaderDetailBlockProps,
	PageHeaderDetailRowProps,
	PageHeaderInfoProps,
	PageHeaderTitleProps,
	SetupAssistantStepProps,
	ToastContainerProps,
	VisualPickerLinkProps,
	WelcomeMatInfoBadgeProps,
	WelcomeMatTileProps,
} from '../index';
import type { LabelProps } from '../utilities/private/label';
import type { ListItemProps } from '../menu-list/types';

type ClassNameOf = {
	alertContainer: AlertContainerProps['className'];
	buttonIcon: ButtonIconProps['className'];
	file: FileProps['className'];
	moreFiles: MoreFilesProps['className'];
	pageHeaderControl: PageHeaderControlProps['className'];
	pageHeaderDetailBlock: PageHeaderDetailBlockProps['className'];
	pageHeaderDetailRow: PageHeaderDetailRowProps['className'];
	pageHeaderInfo: PageHeaderInfoProps['className'];
	pageHeaderTitle: PageHeaderTitleProps['className'];
	setupAssistantStep: SetupAssistantStepProps['className'];
	toastContainer: ToastContainerProps['className'];
	visualPickerLink: VisualPickerLinkProps['className'];
	welcomeMatInfoBadge: WelcomeMatInfoBadgeProps['className'];
	welcomeMatTile: WelcomeMatTileProps['className'];
	label: LabelProps['className'];
	listItem: ListItemProps['className'];
};

// Every prop is exactly `ClassNameValue | undefined`.
type Exactly<A, B> = [A] extends [B] ? ([B] extends [A] ? true : false) : false;
export const allClassNameValue: {
	[K in keyof ClassNameOf]: Exactly<ClassNameOf[K], ClassNameValue | undefined>;
} = {
	alertContainer: true,
	buttonIcon: true,
	file: true,
	moreFiles: true,
	pageHeaderControl: true,
	pageHeaderDetailBlock: true,
	pageHeaderDetailRow: true,
	pageHeaderInfo: true,
	pageHeaderTitle: true,
	setupAssistantStep: true,
	toastContainer: true,
	visualPickerLink: true,
	welcomeMatInfoBadge: true,
	welcomeMatTile: true,
	label: true,
	listItem: true,
};

export const asString: ClassNameOf['alertContainer'] = 'a b';
export const asArray: ClassNameOf['toastContainer'] = ['a', 'b'];
export const asObject: ClassNameOf['file'] = { a: true, b: false };

declare const isActive: boolean;
declare const maybe: boolean | undefined;
declare const readonlyList: readonly string[];

// The forms that `classnames` and `clsx` accept
export const conditionalArray: ClassNameOf['alertContainer'] = [
	'a',
	isActive && 'b',
	null,
	undefined,
];
export const maybeObject: ClassNameOf['pageHeaderInfo'] = { a: maybe };
export const nested: ClassNameOf['listItem'] = ['a', ['b', { c: isActive }]];
export const fromReadonly: ClassNameOf['label'] = readonlyList;
export const conditional: ClassNameOf['file'] = isActive && 'a';

// @ts-expect-error a symbol is not a class name
export const symbolClassName: ClassNameOf['listItem'] = Symbol('a');

// @ts-expect-error an array of symbols is not a list of class names
export const symbolArray: ClassNameOf['alertContainer'] = [Symbol('a')];
