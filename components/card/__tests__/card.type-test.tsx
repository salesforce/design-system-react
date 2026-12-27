/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// Type-level regression tests, checked by `npm run typecheck`. Each
// `@ts-expect-error` fails the build if the line below it stops erroring.

import Card from '../index';
import CardEmpty from '../empty';

export const defaultEmpty = <Card isEmpty />;

export const customEmpty = <Card empty={<CardEmpty heading="No items" />} />;

export const removedEmptyTrue = (
	// @ts-expect-error 11.0.0 removed `empty={true}`; use `isEmpty`
	<Card empty />
);
