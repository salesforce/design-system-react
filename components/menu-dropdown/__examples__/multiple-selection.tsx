import { useState } from 'react';
import MenuDropdown, {
	type MenuDropdownOption,
	type MenuDropdownValue,
} from '@salesforce/design-system-react/components/menu-dropdown';

const options: MenuDropdownOption[] = [
	{ label: 'Menu Item One', value: 'A0' },
	{ label: 'Menu Item Two', value: 'B0' },
	{ type: 'divider' },
	{ label: 'Menu Item Three', value: 'C0' },
	{ label: 'Menu Item Four', value: 'D0' },
	{ label: 'Menu Item Five', value: 'E0' },
];

export default function MenuDropdownMultipleSelection() {
	const [values, setValues] = useState<MenuDropdownValue | undefined>([
		'C0',
		'D0',
	]);
	return (
		<MenuDropdown
			assistiveText={{ icon: 'More Options' }}
			buttonVariant="icon"
			checkmark
			iconCategory="utility"
			iconName="down"
			iconVariant="border-filled"
			id="multiple-dropdown"
			multiple
			onSelect={(event, data) => {
				setValues(data.value);
			}}
			options={options}
			value={values}
		/>
	);
}
