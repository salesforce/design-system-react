import { useState } from 'react';
import MenuDropdown, {
	type MenuDropdownValue,
} from '@salesforce/design-system-react/components/menu-dropdown';

const options = [
	{
		label: 'Table View',
		value: 'table',
		rightIcon: {
			category: 'utility' as const,
			name: 'table',
		},
	},
	{
		label: 'Kanban Board',
		value: 'kanban',
		rightIcon: {
			category: 'utility' as const,
			name: 'kanban',
		},
	},
	{
		label: 'List View',
		value: 'list',
		rightIcon: {
			category: 'utility' as const,
			name: 'side_list',
		},
	},
];

export default function MenuDropdownCheckmark() {
	const [selectedOptionIndex, setSelectedOptionIndex] = useState(0);
	const [value, setValue] = useState<MenuDropdownValue | undefined>('A0');
	const selected = options[selectedOptionIndex];

	return (
		<div className="slds-grid slds-grid_pull-padded slds-grid_vertical-align-center">
			<div className="slds-col_padded">
				<span>Checkmark </span>
				<MenuDropdown
					assistiveText={{ icon: 'Checkmark' }}
					checkmark
					iconCategory="utility"
					iconName="down"
					id="checkmark-menu-dropdown"
					iconVariant="border-filled"
					onSelect={(event, data) => setValue(data.value)}
					options={[
						{ label: 'Menu Item One', value: 'A0' },
						{ label: 'Menu Item Two', value: 'B0' },
						{ label: 'Menu Item Three', value: 'C0' },
					]}
					value={value}
				/>
			</div>
			<div className="slds-col_padded">
				<span>Checkmark with right icon </span>
				<MenuDropdown
					assistiveText={{ icon: 'Checkmark with right icon' }}
					buttonVariant="icon"
					checkmark
					iconCategory={selected.rightIcon.category}
					iconName={selected.rightIcon.name}
					iconSize="large"
					iconVariant="more"
					id="checkmark-menu-dropdown-right-icon"
					onSelect={(event, { optionIndex }) =>
						setSelectedOptionIndex(optionIndex)
					}
					options={options}
					value={selected.value}
				/>
			</div>
		</div>
	);
}
