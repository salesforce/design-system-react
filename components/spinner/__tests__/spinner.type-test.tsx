/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// Type-level regression tests, checked by `npm run typecheck`. Each
// `@ts-expect-error` fails the build if the line below it stops erroring.

import Spinner from '../index';

export const inline = <Spinner placement="inline" hasContainer={false} />;

export const input = <Spinner placement="input" />;

export const unknownPlacement = (
	// @ts-expect-error only `container`, `inline` and `input` exist
	<Spinner placement="floating" />
);

export const removedIsInline = (
	// @ts-expect-error 11.0.0 removed `isInline`; use `placement="inline"`
	<Spinner isInline />
);

export const removedIsInput = (
	// @ts-expect-error 11.0.0 removed `isInput`; use `placement="input"`
	<Spinner isInput />
);

export const removedContainerClassName = (
	// @ts-expect-error 11.0.0 removed `containerClassName`; use `className`
	<Spinner containerClassName="a" />
);

export const removedContainerStyle = (
	// @ts-expect-error 11.0.0 removed `containerStyle`; use `style`
	<Spinner containerStyle={{}} />
);
