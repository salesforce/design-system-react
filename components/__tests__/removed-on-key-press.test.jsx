import { render, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';

import Button from '../button';
import ButtonStateful from '../button-stateful';
import Checkbox from '../checkbox';
import Input from '../input';
import Textarea from '../textarea';

// `onKeyPress` was deprecated in the 11.x RC and is removed in 11.0.0. It is
// ignored, and it logs a one-time development warning.
const cases = [
	['Button', (props) => <Button label="Save" {...props} />, 'button'],
	[
		'ButtonStateful',
		(props) => (
			<ButtonStateful isActive={false} onClick={() => {}} {...props} />
		),
		'button',
	],
	[
		'Checkbox',
		(props) => (
			<Checkbox
				labels={{ label: 'Option' }}
				checked={false}
				onChange={() => {}}
				{...props}
			/>
		),
		'input',
	],
	[
		'Input',
		(props) => <Input label="Name" value="" onChange={() => {}} {...props} />,
		'input',
	],
	[
		'Textarea',
		(props) => (
			<Textarea
				labels={{ label: 'Notes' }}
				value=""
				onChange={() => {}}
				{...props}
			/>
		),
		'textarea',
	],
];

describe.each(cases)(
	'%s: removed onKeyPress',
	(name, renderComponent, selector) => {
		it('is ignored, and warns', () => {
			const consoleError = vi
				.spyOn(console, 'error')
				.mockImplementation(() => {});
			const onKeyPress = vi.fn();
			const { container } = render(renderComponent({ onKeyPress }));

			fireEvent.keyPress(container.querySelector(selector), {
				key: 'Enter',
				charCode: 13,
			});

			expect(onKeyPress).not.toHaveBeenCalled();
			expect(consoleError).toHaveBeenCalledWith(
				expect.stringContaining('`onKeyPress` has reached End-of-Life')
			);
			consoleError.mockRestore();
		});
	}
);
