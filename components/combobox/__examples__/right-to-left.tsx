import { useState } from 'react';
import {
	Combobox,
	DirectionSettings,
	type ComboboxOption,
} from '@salesforce/design-system-react';

const picklistOptions = [
	{ id: '1', label: 'Option One' },
	{ id: '2', label: 'Option Two' },
	{ id: '3', label: 'Option Three' },
	{ id: '4', label: 'Option Four' },
	{ id: '5', label: 'Option Five' },
];

// `DirectionSettings` sets the direction for the component's keyboard and menu
// placement; `dir="rtl"` sets the layout. The SLDS stylesheet is left-to-right
// only, so some visuals look off without a right-to-left SLDS build.
export default function ComboboxRightToLeft() {
	const [selection, setSelection] = useState<ComboboxOption[]>([]);

	return (
		<DirectionSettings direction="rtl">
			<div dir="rtl" style={{ width: '300px' }}>
				<Combobox
					id="rtl-combobox"
					labels={{ label: 'Search', placeholder: 'Search Salesforce' }}
					options={picklistOptions}
					selection={selection}
					variant="readonly"
					events={{
						onSelect: (_event, { selection: newSelection }) => {
							setSelection(newSelection);
						},
					}}
				/>
			</div>
		</DirectionSettings>
	);
}
