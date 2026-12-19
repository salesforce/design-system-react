import { createRef } from 'react';
import { render } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';

import VisualPickerLink from '../link';

describe('VisualPickerLink', () => {
	it('renders an anchor with the href', () => {
		const { container } = render(
			<VisualPickerLink href="https://example.com" title="Title" />
		);

		expect(container.querySelector('a')).toHaveAttribute(
			'href',
			'https://example.com'
		);
	});

	it('warns once when href is missing', () => {
		const consoleError = vi
			.spyOn(console, 'error')
			.mockImplementation(() => {});

		render(<VisualPickerLink title="First" />);
		render(<VisualPickerLink title="Second" />);

		const warnings = consoleError.mock.calls.filter(([message]) =>
			message.includes('`href` is required by SLDSVisualPickerLink')
		);
		expect(warnings).toHaveLength(1);
		consoleError.mockRestore();
	});

	it('passes `ref` to the anchor', () => {
		const ref = createRef();
		const { container } = render(
			<VisualPickerLink ref={ref} href="https://example.com" title="Title" />
		);

		expect(ref.current).toBe(container.querySelector('a'));
	});
});
