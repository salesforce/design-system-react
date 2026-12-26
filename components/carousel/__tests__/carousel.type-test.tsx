/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// Type-level regression tests, checked by `npm run typecheck`. Each
// `@ts-expect-error` fails the build if the line below it stops erroring.

import Carousel from '../index';

export const renderItem = <Carousel items={[]} renderItem={() => <span />} />;

export const onRenderItem = (
	<Carousel
		items={[]}
		// @ts-expect-error 11.0.0 removed `onRenderItem`; use `renderItem`
		onRenderItem={() => <span />}
	/>
);
