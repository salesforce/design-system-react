/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// Type-level regression tests, checked by `npm run typecheck`. Each
// `@ts-expect-error` fails the build if the line below it stops erroring.

import Carousel, { type CarouselItemProps } from '../index';

export const stringHeading = (
	<Carousel id="c1" items={[{ id: '1', heading: 'Visit App Exchange' }]} />
);

export const elementHeading: CarouselItemProps['heading'] = (
	<strong>Visit</strong>
);

// `renderItem` gets the heading as a node
export const renderedHeading = (
	<Carousel
		id="c2"
		items={[{ id: '1', heading: 'Visit' }]}
		renderItem={({ item }) => <h3>{item.heading}</h3>}
	/>
);

// @ts-expect-error a plain object is not a node, and crashed the render
export const objectHeading: CarouselItemProps['heading'] = {};
