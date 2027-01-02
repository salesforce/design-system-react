/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import React, { type ReactElement } from 'react';

/**
 * Clones `element`. `defaults` fill the props that the element does not set,
 * and `overrides` replace the element's own props. Use it for an element
 * whose props type is not known, such as a consumer's child: TypeScript does
 * not check `defaults` and `overrides` against the props.
 */
const cloneWithDefaults = <P>(
	element: ReactElement<P>,
	defaults: object,
	overrides: object = {}
): ReactElement<P> => {
	const ownProps: unknown = element.props;
	return React.cloneElement(element, {
		...defaults,
		...(typeof ownProps === 'object' && ownProps !== null ? ownProps : {}),
		...overrides,
	});
};

export default cloneWithDefaults;
