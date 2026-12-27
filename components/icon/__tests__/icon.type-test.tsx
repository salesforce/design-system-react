/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// Type-level regression tests, checked by `npm run typecheck`. Each
// `@ts-expect-error` fails the build if the line below it stops erroring.

import Icon from '../index';
// @ts-expect-error 11.0.0 removed `ProductTheme`
import type { ProductTheme } from '../index';

export type RemovedProductTheme = ProductTheme;

export const background = (
	<Icon
		category="standard"
		name="account"
		style={{ backgroundColor: '#00857d' }}
	/>
);

export const productTheme = (
	// @ts-expect-error 11.0.0 removed `productTheme`; use `style` or `className`
	<Icon category="standard" name="account" productTheme="sales-cloud" />
);
