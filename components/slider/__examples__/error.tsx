import { useState } from 'react';
import Slider from '@salesforce/design-system-react/components/slider';

export default function SliderError() {
	const [value, setValue] = useState(0);

	return (
		<Slider
			id="error-id"
			hasError
			labels={{
				label: 'Slider Label',
				error: 'There is a problem with this field',
			}}
			aria-describedby="slider-error-message"
			onChange={(event, data) => setValue(data.value)}
			value={value}
		/>
	);
}
