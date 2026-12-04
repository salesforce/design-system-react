import { useState } from 'react';
import RadioButtonGroup from '@salesforce/design-system-react/components/radio-button-group';
import Radio from '@salesforce/design-system-react/components/radio-button-group/radio';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];

// The page keeps the selected `value`; `onChange` reports the new one.
const Base = () => {
	const [value, setValue] = useState<string | null>('Tue');

	return (
		<div>
			<RadioButtonGroup
				labels={{ label: 'Day of week' }}
				name="doc-site-base"
				value={value}
				onChange={(_event, data) => setValue(data.value)}
			>
				{days.map((day) => (
					<Radio
						key={day}
						id={day}
						labels={{ label: day }}
						value={day}
						variant="button-group"
					/>
				))}
			</RadioButtonGroup>
		</div>
	);
};

export default Base;
