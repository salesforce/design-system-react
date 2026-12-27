import { describe, expect, it } from 'vitest';

import truncateByLength from '../by-length';

describe('truncateByLength', () => {
	it('returns a string that fits unchanged', () => {
		expect(truncateByLength({ inputString: 'Short', maxLength: 5 })).toBe(
			'Short'
		);
	});

	it('cuts at a word boundary and adds the truncation characters', () => {
		const result = truncateByLength({
			inputString: 'one two three four',
			maxLength: 12,
		});
		expect(result).toBe('one two...');
		expect(result.length).toBeLessThanOrEqual(12);
	});

	it('counts startingLength toward maxLength', () => {
		expect(
			truncateByLength({
				inputString: 'one two three four',
				maxLength: 12,
				startingLength: 5,
				truncationChars: '…',
			})
		).toBe('one…');
	});

	it('defaults to an empty string', () => {
		expect(truncateByLength({})).toBe('');
	});
});
