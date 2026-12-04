import { useState } from 'react';
import Slider from '@salesforce/design-system-react/components/slider';

export default function SliderSizes() {
	const [values, setValues] = useState({
		large: 0,
		medium: 0,
		small: 0,
		xSmall: 0,
	});
	const setValue = (key: keyof typeof values, value: number) =>
		setValues((previous) => ({ ...previous, [key]: value }));

	return (
		<div className="slds-grid slds-grid_pull-padded slds-grid_vertical-align-center">
			<div className="slds-col_padded">
				<Slider
					id="x-small-id"
					labels={{ label: 'Slider Label' }}
					onChange={(event, data) => setValue('xSmall', data.value)}
					size="x-small"
					value={values.xSmall}
				/>
			</div>
			<div className="slds-col_padded">
				<Slider
					id="small-id"
					labels={{ label: 'Slider Label' }}
					onChange={(event, data) => setValue('small', data.value)}
					size="small"
					value={values.small}
				/>
			</div>
			<div className="slds-col_padded">
				<Slider
					id="medium-id"
					labels={{ label: 'Slider Label' }}
					onChange={(event, data) => setValue('medium', data.value)}
					size="medium"
					value={values.medium}
				/>
			</div>
			<div className="slds-col_padded">
				<Slider
					id="large-id"
					labels={{ label: 'Slider Label' }}
					onChange={(event, data) => setValue('large', data.value)}
					size="large"
					value={values.large}
				/>
			</div>
		</div>
	);
}
