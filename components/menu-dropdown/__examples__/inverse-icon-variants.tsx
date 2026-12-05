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

export default function MenuDropdownInverseIconVariants() {
	return (
		<div className="slds-grid slds-gutters">
			{(['bare-inverse', 'border-inverse'] as const).map((iconVariant) => (
				<div className="slds-col slds-grow-none" key={iconVariant}>
					<MenuDropdown
						assistiveText={{ icon: `More Options (${iconVariant})` }}
						buttonVariant="icon"
						iconCategory="utility"
						iconName="down"
						iconVariant={iconVariant}
						id={`icon-variant-${iconVariant}`}
						options={options}
					/>
				</div>
			))}
		</div>
	);
}
