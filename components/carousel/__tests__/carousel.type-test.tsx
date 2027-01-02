/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// Type-level regression tests, checked by `npm run typecheck`. Each
// `@ts-expect-error` fails the build if the line below it stops erroring.

import type { ReactNode } from 'react';
import Carousel, { type CarouselItemProps } from '../index';

export const stringHeading = (
	<Carousel id="c1" items={[{ id: '1', heading: 'Visit App Exchange' }]} />
);

export const elementHeading: CarouselItemProps['heading'] = (
	<strong>Visit</strong>
);

// `items` takes formatted text as the heading
export const formattedHeading = (
	<Carousel
		id="c3"
		items={[
			{
				id: '1',
				heading: (
					<>
						<strong>Visit</strong> App Exchange
					</>
				),
			},
		]}
	/>
);

// `renderItem` gets the heading as a node
const readHeading = (heading: ReactNode) => heading;
export const renderedHeading = (
	<Carousel
		id="c2"
		items={[{ id: '1', heading: <em>Visit</em> }]}
		renderItem={({ item }) => <h3>{readHeading(item.heading)}</h3>}
	/>
);

export const headingIsNotAString = (
	<Carousel
		id="c4"
		items={[{ id: '1', heading: 'Visit' }]}
		// @ts-expect-error `item.heading` is a node, not a string
		renderItem={({ item }) => item.heading.toUpperCase()}
	/>
);

// @ts-expect-error a plain object is not a node, and crashed the render
export const objectHeading: CarouselItemProps['heading'] = {};
