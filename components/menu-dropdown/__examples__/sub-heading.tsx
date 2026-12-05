import MenuDropdown from '@salesforce/design-system-react/components/menu-dropdown';

export default function MenuDropdownSubHeading() {
	return (
		<MenuDropdown
			assistiveText={{ icon: 'More Options' }}
			iconCategory="utility"
			iconName="down"
			iconVariant="border-filled"
			options={[
				{ label: 'Menu Sub Heading', type: 'header' },
				{ label: 'Menu Item One', value: 'A0' },
				{ label: 'Menu Item Two', value: 'B0' },
				{ label: 'Menu Sub Heading', type: 'header' },
				{ label: 'Menu Item One', value: 'A0' },
				{ label: 'Menu Item Two', value: 'B0' },
			]}
		/>
	);
}
