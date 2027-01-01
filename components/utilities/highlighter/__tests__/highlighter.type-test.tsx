/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// Type-level regression tests for the root `Highlighter`, checked by
// `npm run typecheck`. Each `@ts-expect-error` fails the build if the line
// below it stops erroring.

import {
	Highlighter,
	SLDSHighlighter,
	type HighlighterProps,
} from '../../../index';

export const stringSearch = <Highlighter search="app">Apples</Highlighter>;
export const regExpSearch = (
	<SLDSHighlighter search={/^a/i}>Apples</SLDSHighlighter>
);

// `search` was `any`: it is a string or a RegExp.
// @ts-expect-error a number is not a search
export const numberSearch = <Highlighter search={1}>Apples</Highlighter>;
// @ts-expect-error an array is not a search
export const arraySearch: HighlighterProps = { search: ['a'] };
