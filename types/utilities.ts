/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

/**
 * Types of the text utilities that the package root exports: `Highlighter`,
 * `TextTruncate` and `truncateByLength`. Their modules are under
 * `components/utilities`, which is not an entry point, so the types are
 * declared here.
 */

import type { HTMLAttributes, ReactNode } from 'react';

/**
 * Props of `Highlighter`, a utility that marks each match of `search` in its
 * text. It is not an SLDS blueprint.
 */
export type HighlighterProps = {
	/**
	 * The text to show. A string, or an element whose children are strings:
	 * each string child is highlighted.
	 */
	children?: ReactNode;
	/**
	 * Class names added to the `<span>` that holds the text.
	 */
	className?: string;
	/**
	 * The text to highlight. A string matches literally and ignores case. A
	 * `RegExp` keeps its own flags. When it is empty, no text is highlighted.
	 */
	search?: string | RegExp;
};

/**
 * Props of `TextTruncate`, a utility that cuts `text` to fit the width of its
 * container in `line` lines. It is not an SLDS blueprint. The HTML attributes
 * go on the `<div>` that holds the text, when `wrapper` is not set.
 */
export type TextTruncateProps = Omit<
	HTMLAttributes<HTMLDivElement>,
	'children' | 'prefix'
> & {
	/**
	 * Class names added to the outer container, whose width sets where the text
	 * is cut.
	 */
	containerClassName?: string;
	/**
	 * The number of lines to show before the text is cut. Defaults to `1`.
	 */
	line?: number;
	/**
	 * Text that `wrapper` shows with the output, such as a label. Its width is
	 * kept free on the second line when the text is measured.
	 */
	prefix?: string;
	/**
	 * Text that `wrapper` or `textTruncateChild` shows after `truncateText`. Its
	 * width is kept free on the last line when the text is measured.
	 */
	suffix?: string;
	/**
	 * The text to show and cut. Defaults to `''`.
	 */
	text?: string;
	/**
	 * A node shown after the cut text, such as a "More" link. It shows only
	 * when the text is cut.
	 */
	textTruncateChild?: ReactNode;
	/**
	 * The text added where the text is cut. Defaults to `'…'`.
	 */
	truncateText?: string;
	/**
	 * Renders the output. It receives the output text and, when the text is
	 * cut, `textTruncateChild`. When it is set, the HTML attributes are not
	 * used.
	 */
	wrapper?: (outputText: string, child?: ReactNode) => ReactNode;
};

/**
 * Options of `truncateByLength`, which cuts a string at a word boundary so it
 * fits in `maxLength` characters.
 */
export type TruncateByLengthOptions = {
	/**
	 * The string to cut. Defaults to `''`.
	 */
	inputString?: string;
	/**
	 * The maximum length of the result, `truncationChars` included. Defaults
	 * to `140`.
	 */
	maxLength?: number;
	/**
	 * The text added where the string is cut. Defaults to `'...'`.
	 */
	truncationChars?: string;
	/**
	 * The number of characters that already come before the string, which count
	 * toward `maxLength`. Defaults to `0`.
	 */
	startingLength?: number;
};
