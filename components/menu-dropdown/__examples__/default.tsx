import MenuDropdown from '@salesforce/design-system-react/components/menu-dropdown';

export default function MenuDropdownDefault() {
	return (
		<MenuDropdown
			assistiveText={{ icon: 'More Options' }}
			iconCategory="utility"
			iconName="down"
			iconVariant="border-filled"
			options={[
				{ label: 'Menu Item One', value: 'A0' },
				{ label: 'Menu Item Two', value: 'B0' },
				{ label: 'Menu Item Three', value: 'C0' },
				{ type: 'divider' },
				{ label: 'Menu Item Four', value: 'D0' },
				{ label: 'Menu Item Five', value: 'E0' },
				{ label: 'Menu Item Six', value: 'F0' },
				{ type: 'divider' },
				{ label: 'Menu Item Seven', value: 'G0' },
			]}
		/>
	);
}
