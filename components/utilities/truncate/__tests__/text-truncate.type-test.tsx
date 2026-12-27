/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// Type-level regression tests for the root `TextTruncate` and
// `truncateByLength`, checked by `npm run typecheck`. Each `@ts-expect-error`
// fails the build if the line below it stops erroring.

import { createRef } from 'react';

import {
	SLDSTextTruncate,
	SLDSTruncateByLength,
	TextTruncate,
	truncateByLength,
	type TextTruncateProps,
	type TruncateByLengthOptions,
} from '../../../index';

export const truncate = (
	<TextTruncate
		line={2}
		text="A long sentence"
		textTruncateChild={<a href="#more">More</a>}
		wrapper={(outputText, child) => (
			<p>
				{outputText}
				{child}
			</p>
		)}
	/>
);
export const twin = <SLDSTextTruncate text="A long sentence" id="truncate" />;

// @ts-expect-error `line` is a number
export const stringLine = <TextTruncate line="2" text="A long sentence" />;

// `TextTruncate` is a function component: `ref` gets the outer container
// `<div>`, not a class instance.
export const divRef = <TextTruncate ref={createRef<HTMLDivElement>()} />;
const instanceRef = createRef<{ update: () => void }>();
// @ts-expect-error no class-instance ref
export const withRef = <TextTruncate ref={instanceRef} />;

// The HTML attributes go on the `<div>` that holds the text.
export const divProps: TextTruncateProps = { title: 'Full text' };

// `truncateByLength` returns a string.
export const cut: string = truncateByLength({
	inputString: 'A long sentence',
	maxLength: 8,
});
export const twinCut: string = SLDSTruncateByLength({ inputString: 'Short' });

// @ts-expect-error `maxLength` is a number
export const stringMaxLength = truncateByLength({ maxLength: '8' });
// @ts-expect-error an unknown option
export const unknownOption: TruncateByLengthOptions = { length: 8 };
// @ts-expect-error the options object is required
export const noOptions = truncateByLength();
