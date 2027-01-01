/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import { describe, it, expect } from 'vitest';
import logicalArrowKey from '../key-direction';
import { mapPropToPopperPlacement } from '../dialog-helpers';

describe('logicalArrowKey', () => {
	it('returns every key unchanged in ltr', () => {
		['ArrowLeft', 'ArrowRight', 'ArrowUp', 'Home', 'a'].forEach((key) => {
			expect(logicalArrowKey(key, 'ltr')).toBe(key);
		});
	});

	it('swaps ArrowLeft and ArrowRight in rtl', () => {
		expect(logicalArrowKey('ArrowLeft', 'rtl')).toBe('ArrowRight');
		expect(logicalArrowKey('ArrowRight', 'rtl')).toBe('ArrowLeft');
	});

	it('passes other keys through in rtl', () => {
		['ArrowUp', 'ArrowDown', 'Home', 'End', 'Enter', ' ', ''].forEach((key) => {
			expect(logicalArrowKey(key, 'rtl')).toBe(key);
		});
	});
});

describe('mapPropToPopperPlacement', () => {
	it.each([
		['bottom left', 'bottom-start', 'bottom-end'],
		['bottom right', 'bottom-end', 'bottom-start'],
		['top left', 'top-start', 'top-end'],
		['left', 'left', 'right'],
		['right top', 'right-start', 'left-start'],
		['bottom', 'bottom', 'bottom'],
	])('maps %s to %s in ltr and %s in rtl', (align, ltr, rtl) => {
		expect(mapPropToPopperPlacement(align, 'ltr')).toBe(ltr);
		expect(mapPropToPopperPlacement(align, 'rtl')).toBe(rtl);
	});
});
