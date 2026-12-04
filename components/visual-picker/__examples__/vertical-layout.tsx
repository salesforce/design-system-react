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

export default function VisualPickerVerticalLayout() {
	const [selected, setSelected] = useState('option1');

	return (
		<VisualPicker id="vertical-picker" label="Select Plan" vertical>
			<Radio
				variant="visual-picker"
				id="option1"
				labels={{
					heading: 'Starter',
					label: 'For small teams',
				}}
				checked={selected === 'option1'}
				onChange={() => setSelected('option1')}
				visualPickerFigure={priceTile('$30')}
			/>
			<Radio
				variant="visual-picker"
				id="option2"
				labels={{
					heading: 'Professional',
					label: 'For growing teams',
				}}
				checked={selected === 'option2'}
				onChange={() => setSelected('option2')}
				visualPickerFigure={priceTile('$150')}
			/>
			<Radio
				variant="visual-picker"
				id="option3"
				labels={{
					heading: 'Enterprise',
					label: 'For large orgs',
				}}
				checked={selected === 'option3'}
				onChange={() => setSelected('option3')}
				visualPickerFigure={priceTile('$300')}
			/>
		</VisualPicker>
	);
}
