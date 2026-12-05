import { useState } from 'react';
import Combobox, {
	type ComboboxOption,
} from '@salesforce/design-system-react/components/combobox';
import UNSAFE_DirectionSettings from '@salesforce/design-system-react/components/utilities/UNSAFE_direction';

const picklistOptions = [
	{ id: '1', label: 'Option One' },
	{ id: '2', label: 'Option Two' },
	{ id: '3', label: 'Option Three' },
	{ id: '4', label: 'Option Four' },
	{ id: '5', label: 'Option Five' },
];

// Combobox rendered in RTL mode. Note: the static SLDS 2 CSS is LTR-only,
// so some visuals may look off — this exercises the component's RTL wiring.
export default function ComboboxRightToLeft() {
	const [selection, setSelection] = useState<ComboboxOption[]>([]);

	return (
		<UNSAFE_DirectionSettings.Provider value="rtl">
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
		</UNSAFE_DirectionSettings.Provider>
	);
}
