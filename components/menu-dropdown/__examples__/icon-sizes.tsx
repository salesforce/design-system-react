import MenuDropdown, {
	type MenuDropdownOption,
} from '@salesforce/design-system-react/components/menu-dropdown';

const options: MenuDropdownOption[] = [
	{ label: 'Menu Item One', value: 'A0' },
	{ label: 'Menu Item Two', value: 'B0' },
	{ type: 'divider' },
	{ label: 'Menu Item Three', value: 'C0' },
	{ label: 'Menu Item Four', value: 'D0' },
	{ label: 'Menu Item Five', value: 'E0' },
];

export default function MenuDropdownIconSizes() {
	return (
		<div className="slds-grid slds-gutters slds-grid_vertical-align-center">
			{(['xx-small', 'x-small', 'small', 'medium', 'large'] as const).map(
				(iconSize) => (
					<div className="slds-col slds-grow-none" key={iconSize}>
						<MenuDropdown
							assistiveText={{ icon: `More Options (${iconSize})` }}
							buttonVariant="icon"
							iconCategory="utility"
							iconName="down"
							iconSize={iconSize}
							iconVariant="border-filled"
							id={`icon-size-${iconSize}`}
							options={options}
						/>
					</div>
				)
			)}
		</div>
	);
}
