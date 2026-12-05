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

export default function MenuDropdownWithNubbins() {
	const nubbinPositions = [
		'top left',
		'top',
		'top right',
		'bottom left',
		'bottom',
		'bottom right',
	] as const;

	return (
		<div className="slds-grid slds-wrap">
			{nubbinPositions.map((position) => (
				<div
					className="slds-col slds-size_1-of-3"
					key={`nubbin-${position.replace(' ', '-')}`}
					style={{ minHeight: '300px', padding: '20px' }}
				>
					<MenuDropdown
						id={`nubbin-${position.replace(' ', '-')}`}
						menuPosition="relative"
						nubbinPosition={position}
						options={options.slice(0, 5)}
						trigger={
							<Button
								variant="icon"
								iconVariant="container"
								iconCategory="utility"
								iconName="settings"
								label={position}
							/>
						}
					/>
				</div>
			))}
		</div>
	);
}
