import { useState } from 'react';
import VisualPicker from '@salesforce/design-system-react/components/visual-picker';
import Radio from '@salesforce/design-system-react/components/radio';

// Price-tile content rendered inside each option.
const priceTile = (price: string) => (
	<span>
		<span className="slds-text-heading_large">{price}</span>
		<span className="slds-text-title">USD/user/month *</span>
	</span>
);

export default function VisualPickerRadio() {
	const [selected, setSelected] = useState('option1');

	return (
		<VisualPicker id="radio-picker" label="Select an Option">
			<Radio
				variant="visual-picker"
				id="option1"
				labels={{
					heading: 'Lightning Professional',
					label: 'Complete CRM for teams of any size',
				}}
				checked={selected === 'option1'}
				onChange={() => setSelected('option1')}
				visualPickerFigure={priceTile('$30')}
			/>
			<Radio
				variant="visual-picker"
				id="option2"
				labels={{
					heading: 'Lightning Enterprise',
					label: 'Everything you need to take support further',
				}}
				checked={selected === 'option2'}
				onChange={() => setSelected('option2')}
				visualPickerFigure={priceTile('$150')}
			/>
			<Radio
				variant="visual-picker"
				id="option3"
				labels={{
					heading: 'Lightning Unlimited',
					label: 'Complete support with enterprise customization',
				}}
				checked={selected === 'option3'}
				onChange={() => setSelected('option3')}
				visualPickerFigure={priceTile('$300')}
			/>
		</VisualPicker>
	);
}
