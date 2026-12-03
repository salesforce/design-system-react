/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import type { Flexibility } from '../types';

/** Every token `flexibility` accepts, in LBC order. */
export const FLEXIBILITY_TOKENS: readonly Flexibility[] = [
	'auto',
	'shrink',
	'no-shrink',
	'grow',
	'no-grow',
	'no-flex',
];

/**
 * Normalize the `flexibility` prop into a token array. Mirrors
 * `lightning-layout-item`, which accepts either an array of tokens or a
 * comma-separated string (e.g. `"auto, no-shrink"`). Tokens are trimmed and
 * empty entries dropped. Unknown tokens pass through. The caller renders no class for them
 * (matching LBC) and check-props warns about them in development.
 *
 * Shared by rendering (layout-item) and conflict validation (check-props) so
 * both interpret the prop identically.
 */
const normalizeFlexibility = (
	flexibility?: Flexibility | Flexibility[] | string
): string[] => {
	if (flexibility == null) return [];
	const tokens = Array.isArray(flexibility)
		? flexibility
		: String(flexibility).split(',');
	return tokens.map((token) => token.trim()).filter(Boolean);
};

export default normalizeFlexibility;
