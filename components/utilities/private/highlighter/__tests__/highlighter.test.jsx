import { render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import Highlighter from '../index';

// Regression: `react-highlighter-ts` hard-depended on React 17, so a
// consumer's install nested a React 17 under it and every highlight threw
// "Objects are not valid as a React child". The highlighter has no
// dependency now; `check-packed-install` checks a consumer gets one React.
describe('Highlighter', () => {
	it('marks every case-insensitive match of a string and keeps the rest as spans', () => {
		const { container } = render(
			<Highlighter search="ap" className="label">
				Apple and grape
			</Highlighter>
		);
		expect(container.innerHTML).toBe(
			'<span><span class="label" title="Apple and grape">' +
				'<mark class="">Ap</mark><span>ple and gr</span><mark class="">ap</mark><span>e</span>' +
				'</span></span>'
		);
	});

	it('treats a string search literally, not as a pattern', () => {
		const { container } = render(
			<Highlighter search="a.c">abc a.c</Highlighter>
		);
		expect(
			[...container.querySelectorAll('mark')].map((m) => m.textContent)
		).toEqual(['a.c']);
	});

	it('uses a RegExp search as given, even with the global flag', () => {
		const { container } = render(
			<Highlighter search={/b+/g}>abbcb</Highlighter>
		);
		expect(
			[...container.querySelectorAll('mark')].map((m) => m.textContent)
		).toEqual(['bb', 'b']);
	});

	it('keeps the text, unmarked, on a zero-width match', () => {
		const { container } = render(<Highlighter search={/x*/}>abc</Highlighter>);
		expect(container.querySelector('mark')).toBeNull();
		expect(container.textContent).toBe('abc');
	});

	// The RegExp runs on the full text, not on a slice after each match, so
	// anchors, `\b` and lookbehind see the text around a match.
	it('matches a RegExp anchor only at the start of the text', () => {
		const { container } = render(
			<Highlighter search={/^ab/}>abab</Highlighter>
		);
		expect(container.innerHTML).toBe(
			'<span><span title="abab"><mark class="">ab</mark><span>ab</span></span></span>'
		);
	});

	it('keeps word-boundary context for a RegExp `\\b`', () => {
		const { container } = render(
			<Highlighter search={/\bab/}>abab ab</Highlighter>
		);
		expect(container.innerHTML).toBe(
			'<span><span title="abab ab">' +
				'<mark class="">ab</mark><span>ab </span><mark class="">ab</mark>' +
				'</span></span>'
		);
	});

	it('keeps lookbehind context for a RegExp', () => {
		const { container } = render(
			<Highlighter search={/(?<=a)a/}>aaa</Highlighter>
		);
		expect(container.innerHTML).toBe(
			'<span><span title="aaa">' +
				'<span>a</span><mark class="">a</mark><mark class="">a</mark>' +
				'</span></span>'
		);
	});

	it('marks later matches after a zero-width match', () => {
		const { container } = render(
			<Highlighter search={/\d*/}>ab12c3</Highlighter>
		);
		expect(container.innerHTML).toBe(
			'<span><span title="ab12c3">' +
				'<span>ab</span><mark class="">12</mark><span>c</span><mark class="">3</mark>' +
				'</span></span>'
		);
	});

	it('renders duplicate string children without a duplicate-key warning', () => {
		const error = vi.spyOn(console, 'error').mockImplementation(() => {});
		try {
			const { container } = render(
				<Highlighter search="a">
					<span>
						{'a'}
						<b>-</b>
						{'a'}
					</span>
				</Highlighter>
			);
			expect(container.querySelectorAll('mark')).toHaveLength(2);
			expect(error).not.toHaveBeenCalled();
		} finally {
			error.mockRestore();
		}
	});

	it('renders the text unmarked without a search', () => {
		const { container } = render(
			<Highlighter className="label">Apple</Highlighter>
		);
		expect(container.innerHTML).toBe(
			'<span class="label" title="Apple">Apple</span>'
		);
	});
});
