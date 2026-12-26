/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import React, { type ReactNode } from 'react';
import classNames from 'classnames';

import { toClassValue } from './element-prop';

import type { TriggerRender } from '../types/common';

export type { TriggerRender };

// Props that hold space-separated lists, so both sides' values are kept
const JOINED_PROPS = ['className', 'aria-describedby', 'aria-labelledby'];

const isHandlerKey = (key: string) => /^on[A-Z]/.test(key);

// A ref from either side: a callback ref, or an object ref to set `current` on
const setRef = (ref: unknown, node: unknown) => {
	if (typeof ref === 'function') {
		ref(node);
	} else if (ref) {
		Object.assign(ref, { current: node });
	}
};

const toStyle = (value: unknown): object =>
	typeof value === 'object' && value !== null ? value : {};

const ownProps = (props: object): Record<string, unknown> =>
	Object.fromEntries(Object.entries(props));

/**
 * Merges a component's props into the props of an element a consumer passed it.
 * The consumer's props win, except:
 * - event handlers (`onClick`, …) are composed: the consumer's runs, then the component's
 * - `ref`s are composed, so both are set
 * - `className`, `aria-describedby` and `aria-labelledby` are joined, without duplicates
 * - `style`s are merged, the consumer's properties winning
 * An `undefined` consumer value never overrides the component's.
 */
const mergeProps = (
	componentPropsArg: object,
	consumerPropsArg: object
): Record<string, unknown> => {
	const componentProps = ownProps(componentPropsArg);
	const consumerProps = ownProps(consumerPropsArg);
	const merged: Record<string, unknown> = { ...componentProps };

	Object.keys(consumerProps).forEach((key) => {
		const consumerValue = consumerProps[key];
		const componentValue = componentProps[key];

		if (consumerValue === undefined) return;

		if (
			isHandlerKey(key) &&
			typeof consumerValue === 'function' &&
			typeof componentValue === 'function'
		) {
			merged[key] = (...args: unknown[]) => {
				consumerValue(...args);
				componentValue(...args);
			};
		} else if (key === 'ref' && componentValue) {
			merged.ref = (node: unknown) => {
				setRef(consumerValue, node);
				setRef(componentValue, node);
			};
		} else if (JOINED_PROPS.includes(key)) {
			const tokens = classNames(
				toClassValue(componentValue),
				toClassValue(consumerValue)
			).split(' ');
			merged[key] =
				Array.from(new Set(tokens)).filter(Boolean).join(' ') || undefined;
		} else if (key === 'style' && componentValue) {
			merged.style = {
				...toStyle(componentValue),
				...toStyle(consumerValue),
			};
		} else {
			merged[key] = consumerValue;
		}
	});

	return merged;
};

/**
 * Renders a `TriggerRender` slot with the component's trigger props.
 */
export const renderTrigger = <P extends object>(
	trigger: TriggerRender<P>,
	props: P
): ReactNode => {
	if (typeof trigger === 'function') {
		return trigger(props);
	}
	if (React.isValidElement(trigger)) {
		const triggerProps: unknown = trigger.props;
		return React.cloneElement(
			trigger,
			mergeProps(props, toStyle(triggerProps))
		);
	}
	return trigger;
};

export default mergeProps;
