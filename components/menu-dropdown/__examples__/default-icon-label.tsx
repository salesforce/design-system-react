import MenuDropdown from '@salesforce/design-system-react/components/menu-dropdown';

export default function MenuDropdownIconLabel() {
	return (
		<MenuDropdown
			align="right"
			iconCategory="utility"
			iconName="down"
			iconPosition="right"
			label="Dropdown"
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
