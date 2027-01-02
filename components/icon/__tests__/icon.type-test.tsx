/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// Type-level regression tests, checked by `npm run typecheck`. Each
// `@ts-expect-error` fails the build if the line below it stops erroring.

import Icon, { type IconInlineData, type IconSvgProps } from '../index';

export const onePath = (
	<Icon
		assistiveText={{ label: 'Warning' }}
		icon={{ viewBox: '0 0 52 52', path: { d: 'M0 0h52v52H0z' } }}
	/>
);

export const pathArray = (
	<Icon
		assistiveText={{ label: 'Warning' }}
		icon={{
			viewBox: '0 0 52 52',
			path: [{ d: 'M0 0h52v52H0z' }, { d: 'M1 1h50v50H1z', fill: '#fff' }],
		}}
	/>
);

// Groups nest, and each group holds its own shapes and groups
export const nestedGroups: IconInlineData = {
	viewBox: '0 0 52 52',
	g: [
		{ circle: { cx: 26, cy: 26, r: 20 } },
		{ g: { ellipse: [{ cx: 26, cy: 26, rx: 10, ry: 5 }] } },
	],
};

export const unknownShape = (
	<Icon
		assistiveText={{ label: 'Warning' }}
		// @ts-expect-error the icon renders only `path`, `circle`, `ellipse` and `g`
		icon={{ viewBox: '0 0 1 1', polygon: {} }}
	/>
);

// @ts-expect-error a nested group takes the same keys
export const unknownNestedShape: IconInlineData = { g: { polygon: {} } };

// @ts-expect-error `viewBox` is a string
export const numberViewBox: IconInlineData = { viewBox: 52 };

export const rtl: IconSvgProps['direction'] = 'rtl';

// @ts-expect-error `direction` is 'ltr' or 'rtl'
export const badDirection: IconSvgProps['direction'] = 'up';
