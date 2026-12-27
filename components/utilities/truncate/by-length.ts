/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import type { TruncateByLengthOptions } from '../../../types/utilities';

/**
 * Cut `inputString` at a word boundary and add `truncationChars`, so that
 * `startingLength` plus the result is at most `maxLength` characters. A string
 * of `maxLength` characters or fewer comes back unchanged.
 */
export default function truncateByLength({
	inputString = '',
	maxLength = 140,
	truncationChars = '...',
	startingLength = 0,
}: TruncateByLengthOptions): string {
	let outputString: string;

	if (inputString.length <= maxLength) {
		outputString = inputString;
	} else {
		const words = inputString.split(' ');
		let length = startingLength + truncationChars.length - 1;

		outputString = words
			.reduce<string[]>((combined, word) => {
				length += word.length + 1;

				if (length <= maxLength) {
					combined.push(word);
				}

				return combined;
			}, [])
			.join(' ');

		outputString += truncationChars;
	}

	return outputString;
}
