/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import React, {
	type ComponentType,
	type ElementType,
	type ReactElement,
	type ReactNode,
} from 'react';

/**
 * True when `node` is an element of one of the given components. Library
 * parents use this to find their child components by reference instead of by
 * `displayName`, which minifiers, HOCs and Storybook docgen can change.
 *
 * With one component, the element's props get that component's props type.
 */
function isElementOfType<P>(
	node: ReactNode,
	type: ComponentType<P>
): node is ReactElement<P>;
function isElementOfType<P = unknown>(
	node: ReactNode,
	...types: ElementType[]
): node is ReactElement<P>;
function isElementOfType(node: ReactNode, ...types: ElementType[]): boolean {
	return React.isValidElement(node) && types.some((type) => type === node.type);
}

export default isElementOfType;
