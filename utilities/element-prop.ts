/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import type { ReactElement } from 'react';
import type { Argument } from 'classnames';

/**
 * Reads one prop of an element whose props type is not known, such as a
 * consumer's child element.
 */
export const getElementProp = (
	element: ReactElement,
	name: string
): unknown => {
	const props: unknown = element.props;
	return typeof props === 'object' && props !== null
		? Reflect.get(props, name)
		: undefined;
};

/**
 * Narrows a value of unknown type to a `classnames` argument. `classnames`
 * keeps strings, numbers, arrays and objects and skips other values, so this
 * changes no class list.
 */
export const toClassValue = (value: unknown): Argument =>
	typeof value === 'string' ||
	typeof value === 'number' ||
	(typeof value === 'object' && value !== null)
		? value
		: undefined;

/**
 * Reads a string prop of an element whose props type is not known. A value
 * that is not a string gives `undefined`.
 */
export const getStringProp = (
	element: ReactElement,
	name: string
): string | undefined => {
	const value = getElementProp(element, name);
	return typeof value === 'string' ? value : undefined;
};

/** Narrows a value of unknown type to an object whose keys can be read. */
export const isRecord = (value: unknown): value is Record<string, unknown> =>
	typeof value === 'object' && value !== null;

/**
 * Gives the props of an element whose props type is not known, or an empty
 * object when the props are not an object.
 */
export const getElementProps = (
	element: ReactElement
): Record<string, unknown> => {
	const props: unknown = element.props;
	return isRecord(props) ? props : {};
};

/** Reads the `displayName` of an element type, such as a component function. */
export const getDisplayName = (type: unknown): unknown =>
	(typeof type === 'function' || isRecord(type)) && 'displayName' in type
		? type.displayName
		: undefined;
