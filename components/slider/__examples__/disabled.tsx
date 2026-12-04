import { useState } from 'react';
import Slider from '@salesforce/design-system-react/components/slider';

export default function SliderDisabled() {
	const [value, setValue] = useState(0);

	return (
		<Slider
			id="disabled-id"
			labels={{ label: 'Slider Label' }}
			disabled
			onChange={(event, data) => setValue(data.value)}
			value={value}
		/>
	);
}
