import { useState } from 'react';
import RadioGroup from '@salesforce/design-system-react/components/radio-group';
import Radio from '@salesforce/design-system-react/components/radio-group/radio';

const values = ['Radio Label One', 'Radio Label Two'];

// The page keeps the selected `value`; `onChange` reports the new one.
const Base = () => {
	const [value, setValue] = useState<string | null>(null);

	return (
		<div>
			<RadioGroup
				labels={{ label: 'Radio Group Label' }}
				value={value}
				onChange={(_event, data) => setValue(data.value)}
			>
				{values.map((item) => (
					<Radio
						key={item}
						id={item}
						labels={{ label: item }}
						value={item}
						variant="base"
					/>
				))}
			</RadioGroup>
		</div>
	);
};

export default Base;
