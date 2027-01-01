import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import TextTruncate from '../index';

// `TextTruncate` measures text with a canvas and reads the container width,
// so it needs real layout.
const text =
	'Cloud Kicks makes custom sneakers. Each pair is made to order, so a shipment can take up to three weeks to arrive.';

describe('TextTruncate', () => {
	it('cuts the text to fit the container and shows textTruncateChild', async () => {
		render(
			<div style={{ width: '8rem' }}>
				<TextTruncate
					id="cut"
					text={text}
					textTruncateChild={<a href="#more">More</a>}
				/>
			</div>
		);
		const output = await screen.findByText(/…/);
		expect(output.id).toBe('cut');
		expect(output.textContent.length).toBeLessThan(text.length);
		expect(screen.getByRole('link', { name: 'More' })).toBeTruthy();
	});

	it('shows text that fits, with no truncation text or child', async () => {
		render(
			<div style={{ width: '40rem' }}>
				<TextTruncate
					text="Short text"
					textTruncateChild={<a href="#more">More</a>}
				/>
			</div>
		);
		expect((await screen.findByText('Short text')).textContent).toBe(
			'Short text'
		);
		expect(screen.queryByRole('link')).toBeNull();
	});

	it('passes the output to wrapper', async () => {
		render(
			<div style={{ width: '8rem' }}>
				<TextTruncate
					text={text}
					wrapper={(outputText) => <p data-testid="wrapped">{outputText}</p>}
				/>
			</div>
		);
		expect((await screen.findByTestId('wrapped')).textContent).toMatch(/…\s$/);
	});
});
