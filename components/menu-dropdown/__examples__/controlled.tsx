import { useState } from 'react';
import MenuDropdown, {
	type MenuDropdownOption,
} from '@salesforce/design-system-react/components/menu-dropdown';
import Button from '@salesforce/design-system-react/components/button';

const options: MenuDropdownOption[] = [
	{ label: 'Menu Item One', value: 'A0' },
	{ label: 'Menu Item Two', value: 'B0' },
	{ type: 'divider' },
	{ label: 'Menu Item Three', value: 'C0' },
	{ label: 'Menu Item Four', value: 'D0' },
	{ label: 'Menu Item Five', value: 'E0' },
];

export default function MenuDropdownControlled() {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<div className="slds-grid">
			<div className="slds-col slds-m-right_medium">
				<MenuDropdown
					align="right"
					id="controlled-dropdown"
					isOpen={isOpen}
					label="Controlled Dropdown"
					onRequestClose={() => setIsOpen(false)}
					onRequestOpen={() => setIsOpen(true)}
					options={options}
				/>
			</div>
			<div className="slds-col">
				<Button
					label="Force Open"
					onClick={() => setIsOpen(true)}
					className="slds-m-right_small"
				/>
				<Button label="Force Close" onClick={() => setIsOpen(false)} />
			</div>
		</div>
	);
}
