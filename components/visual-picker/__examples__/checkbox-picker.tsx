import { useState } from 'react';
import VisualPicker from '@salesforce/design-system-react/components/visual-picker';
import Checkbox from '@salesforce/design-system-react/components/checkbox';

// Price-tile content rendered inside each option.
const priceTile = (price: string) => (
	<span>
		<span className="slds-text-heading_large">{price}</span>
		<span className="slds-text-title">USD/user/month *</span>
	</span>
);

export default function VisualPickerCheckbox() {
	const [checked, setChecked] = useState({
		accounts: true,
		contacts: false,
		leads: false,
	});
	const toggle = (key: keyof typeof checked) =>
		setChecked((prev) => ({ ...prev, [key]: !prev[key] }));

	return (
		<VisualPicker id="checkbox-picker" label="Select Features">
			<Checkbox
				variant="visual-picker"
				id="accounts"
				labels={{ heading: 'Accounts', label: 'Track companies' }}
				checked={checked.accounts}
				onChange={() => toggle('accounts')}
				visualPickerFigure={priceTile('$30')}
			/>
			<Checkbox
				variant="visual-picker"
				id="contacts"
				labels={{ heading: 'Contacts', label: 'Track people' }}
				checked={checked.contacts}
				onChange={() => toggle('contacts')}
				visualPickerFigure={priceTile('$50')}
			/>
			<Checkbox
				variant="visual-picker"
				id="leads"
				labels={{ heading: 'Leads', label: 'Track prospects' }}
				checked={checked.leads}
				onChange={() => toggle('leads')}
				visualPickerFigure={priceTile('$70')}
			/>
		</VisualPicker>
	);
}
