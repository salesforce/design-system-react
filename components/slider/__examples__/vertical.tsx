import { useState } from 'react';
import Slider from '@salesforce/design-system-react/components/slider';

export default function SliderVertical() {
	const [value, setValue] = useState(0);

	return (
		<Slider
			id="vertical-id"
			labels={{ label: 'Slider Label' }}
			onChange={(event, data) => setValue(data.value)}
			value={value}
			vertical
		/>
	);
}
