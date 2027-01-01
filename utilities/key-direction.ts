/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import type { Direction } from '../types/common';

/**
 * Returns the arrow key as it reads in a left-to-right layout. In `'rtl'`,
 * `ArrowLeft` and `ArrowRight` swap, so a handler written for LTR moves the
 * other way. Every other key passes through.
 *
 * ```ts
 * switch (logicalArrowKey(event.key, useDirection())) {
 *   case 'ArrowRight': // next item: right in LTR, left in RTL
 * }
 * ```
 */
const logicalArrowKey = (key: string, direction: Direction): string => {
	if (direction !== 'rtl') return key;
	if (key === 'ArrowLeft') return 'ArrowRight';
	if (key === 'ArrowRight') return 'ArrowLeft';
	return key;
};

export default logicalArrowKey;
