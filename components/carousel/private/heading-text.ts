/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import { isValidElement, type ReactNode } from 'react';

/**
 * The text of a heading node: its strings and numbers, with the text of each
 * element's children. `<strong>Visit</strong> today` is "Visit today".
 */
export default function headingText(node: ReactNode): string {
	if (typeof node === 'string') return node;
	if (typeof node === 'number' || typeof node === 'bigint') return String(node);
	if (Array.isArray(node)) return node.map(headingText).join('');
	if (isValidElement<{ children?: ReactNode }>(node))
		return headingText(node.props.children);
	return '';
}
