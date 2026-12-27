import { useState } from 'react';
import { render, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, afterEach } from 'vitest';

import RadioButtonGroup from '../';
import Radio from '../radio';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];

const RadioButtonGroupExample = ({
	labels = { label: 'Day of week' },
	onChange,
	...rest
}) => {
	const [value, setValue] = useState('Tue');
	return (
		<RadioButtonGroup
			labels={labels}
			value={value}
			onChange={(event, data) => {
				onChange?.(event, data);
				setValue(data.value);
			}}
			{...rest}
		>
			{days.map((day) => (
				<Radio
					key={day}
					labels={{ label: day }}
					value={day}
					variant="button-group"
				/>
			))}
		</RadioButtonGroup>
	);
};

const getRadio = (container, value) =>
	container.querySelector(`input[value="${value}"]`);

describe('RadioButtonGroup', () => {
	afterEach(() => {
		vi.restoreAllMocks();
	});

	it('renders a radio button group', () => {
		const { container } = render(<RadioButtonGroupExample />);

		const radios = container.querySelectorAll('input[type="radio"]');
		expect(radios).toHaveLength(5);

		expect(getRadio(container, 'Tue')).toBeChecked();
		expect(getRadio(container, 'Mon')).not.toBeChecked();

		const legend = container.querySelector('legend');
		expect(legend).toBeInTheDocument();
		expect(legend.textContent).toBe('Day of week');
	});

	it('renders a disabled state', () => {
		const { container } = render(<RadioButtonGroupExample disabled />);

		const radios = container.querySelectorAll('input[type="radio"]');
		radios.forEach((radio) => {
			expect(radio).toBeDisabled();
		});
	});

	it('renders a required indicator', () => {
		const { container } = render(<RadioButtonGroupExample required />);

		const abbr = container.querySelector('abbr');
		expect(abbr).toBeInTheDocument();
		expect(abbr.textContent).toContain('Required');
	});

	it('triggers a change callback with the requested value', () => {
		const onChange = vi.fn();
		const { container } = render(
			<RadioButtonGroupExample onChange={onChange} />
		);

		fireEvent.click(getRadio(container, 'Mon'));

		expect(onChange.mock.calls[0][1]).toEqual({ value: 'Mon' });
		expect(getRadio(container, 'Mon')).toBeChecked();
		expect(getRadio(container, 'Tue')).not.toBeChecked();
	});

	it('honors value: selection does not change unless the parent updates it', () => {
		const onChange = vi.fn();
		const { container } = render(
			<RadioButtonGroup value="Tue" onChange={onChange}>
				{days.map((day) => (
					<Radio
						key={day}
						labels={{ label: day }}
						value={day}
						variant="button-group"
					/>
				))}
			</RadioButtonGroup>
		);

		fireEvent.click(getRadio(container, 'Mon'));
		expect(onChange).toHaveBeenCalledTimes(1);
		expect(getRadio(container, 'Tue')).toBeChecked();
		expect(getRadio(container, 'Mon')).not.toBeChecked();
	});

	it('ignores checked on each Radio in favor of the group value, and warns', () => {
		const consoleError = vi
			.spyOn(console, 'error')
			.mockImplementation(() => {});

		const { container } = render(
			<RadioButtonGroup value="Mon" onChange={() => {}}>
				{days.map((day) => (
					<Radio
						key={day}
						labels={{ label: day }}
						value={day}
						checked={day === 'Tue'}
						variant="button-group"
					/>
				))}
			</RadioButtonGroup>
		);

		expect(getRadio(container, 'Mon')).toBeChecked();
		expect(getRadio(container, 'Tue')).not.toBeChecked();
		expect(consoleError).toHaveBeenCalledWith(
			expect.stringContaining('`checked` has reached End-of-Life')
		);
		consoleError.mockRestore();
	});
});

describe('RadioButtonGroup: required `onChange`', () => {
	it('warns once when `onChange` is missing, and not when exempt', () => {
		const consoleError = vi
			.spyOn(console, 'error')
			.mockImplementation(() => {});
		const requiredWarnings = () =>
			consoleError.mock.calls
				.map((call) => call.join(' '))
				.filter((m) => m.includes('`onChange` is required by'));

		// `disabled` doesn't need `onChange`
		render(
			<RadioButtonGroup disabled labels={{ label: 'A' }} value={null}>
				{null}
			</RadioButtonGroup>
		);
		expect(requiredWarnings()).toHaveLength(0);
		render(
			<RadioButtonGroup labels={{ label: 'B' }} value={null}>
				{null}
			</RadioButtonGroup>
		);
		expect(requiredWarnings()).toHaveLength(1);

		consoleError.mockRestore();
	});
});
