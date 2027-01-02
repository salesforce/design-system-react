/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import { type ReactNode } from 'react';

import escapeRegExp from 'lodash.escaperegexp';

// ## Constants
import { HIGHLIGHTER } from '../../../../utilities/constants';

// A global matcher, so `exec` resumes at `lastIndex` on the full text: a
// string search matches literally and case-insensitively, and a RegExp keeps
// its own flags (minus `y`, which would stop at the first gap between
// matches).
const toMatcher = (search: string | RegExp) =>
	search instanceof RegExp
		? new RegExp(search.source, `${search.flags.replace(/[gy]/g, '')}g`)
		: new RegExp(escapeRegExp(search), 'gi');

/**
 * Split `text` into plain `<span>`s and `<mark>`ed matches of `search`. Same
 * markup as `react-highlighter-ts`, which this replaces: it hard-depends on
 * React 17, so a consumer's install nested a React 17 copy under it whose
 * elements React 19 refuses to render.
 *
 * The matcher runs on the full text, so anchors, `\b` and lookbehind see the
 * text around each match. A zero-width match is not marked; the search
 * continues one character after it.
 */
const highlight = (text: string, search: string | RegExp) => {
	const matcher = toMatcher(search);
	const parts: ReactNode[] = [];
	// Each part's key is its start offset, which is unique in the text.
	const pushPlain = (start: number, end: number) => {
		if (end > start) {
			parts.push(<span key={start}>{text.slice(start, end)}</span>);
		}
	};
	let plainStart = 0;
	let match = matcher.exec(text);
	while (match) {
		const end = match.index + match[0].length;
		if (match[0] === '') {
			// Step past the empty match (a whole code point in `u`/`v` mode).
			const wide =
				/[uv]/.test(matcher.flags) && (text.codePointAt(end) ?? 0) > 0xffff;
			matcher.lastIndex = end + (wide ? 2 : 1);
		} else {
			pushPlain(plainStart, match.index);
			parts.push(
				<mark key={match.index} className="">
					{match[0]}
				</mark>
			);
			plainStart = end;
		}
		match = matcher.exec(text);
	}
	pushPlain(plainStart, text.length);
	return parts;
};

const HighlightedText = ({
	className,
	search,
	text,
}: {
	className?: string;
	search: string | RegExp;
	text: string;
}) => (
	<span className={className} title={text}>
		{highlight(text, search)}
	</span>
);

export interface HighlighterProps {
	/**
	 * The full string to display.
	 */
	children?: ReactNode;
	className?: string;
	/**
	 * The string of text (or Regular Expression) to highlight.
	 */
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	search?: any;
}

/**
 * A utility component that highlights occurrences of a particular pattern in its contents.
 */
const Highlighter = (props: HighlighterProps) => {
	if (props.search) {
		const { search } = props;
		let children;
		if (typeof props.children === 'string') {
			children = (
				<HighlightedText
					className={props.className}
					search={search}
					text={props.children}
				/>
			);
		} else {
			const findString = (nodeArr: ReactNode[]) =>
				// Key by position: two equal strings would share a key.
				nodeArr.map((element, index) => {
					let newElement;
					if (typeof element === 'string') {
						newElement = (
							<HighlightedText
								key={index}
								className={props.className}
								search={search}
								text={element}
							/>
						);
					} else {
						newElement = element;
					}
					return newElement;
				});

			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			const childElement = props.children as any;
			if (childElement && childElement.props) {
				const node = childElement.props.children;
				children = node instanceof Array ? findString(node) : node;
			}
		}

		return <span>{children}</span>;
	}

	if (typeof props.children === 'string') {
		return (
			<span className={props.className} title={props.children}>
				{props.children}
			</span>
		);
	}

	return <span className={props.className}>{props.children}</span>;
};

// ### Display Name
Highlighter.displayName = HIGHLIGHTER;

export default Highlighter;
