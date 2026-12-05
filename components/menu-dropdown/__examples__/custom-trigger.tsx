import MenuDropdown from '@salesforce/design-system-react/components/menu-dropdown';
import Button from '@salesforce/design-system-react/components/button';

export default function MenuDropdownCustomTrigger() {
	return (
		<MenuDropdown
			tabIndex={-1}
			align="right"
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
			// `trigger` is the element that opens the menu. A `Button` takes MenuDropdown's
			// button props as defaults, which its own props override. Any other focusable
			// element works too, or a function that receives the trigger props and places them.
			trigger={
				<Button
					iconCategory="utility"
					iconName="down"
					iconPosition="right"
					label="Dropdown"
				/>
			}
		/>
	);
}
