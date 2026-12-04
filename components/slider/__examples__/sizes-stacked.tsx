import { useState } from 'react';
import Slider from '@salesforce/design-system-react/components/slider';

export default function SliderSizesStacked() {
	const [values, setValues] = useState({
		'x-small': 50,
		small: 50,
		medium: 50,
		large: 50,
	});
	const sizes = [
		{ size: 'x-small', label: 'X-Small' },
		{ size: 'small', label: 'Small' },
		{ size: 'medium', label: 'Medium' },
		{ size: 'large', label: 'Large' },
	] as const;

	return (
		<div className="slds-grid slds-grid_vertical slds-gutters">
			{sizes.map(({ size, label }) => (
				<Slider
					key={size}
					labels={{ label }}
					size={size}
					value={values[size]}
					onChange={(event, data) =>
						setValues((previous) => ({ ...previous, [size]: data.value }))
					}
				/>
			))}
		</div>
	);
}
