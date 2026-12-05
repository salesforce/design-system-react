import { useState } from 'react';
import Combobox, {
	type ComboboxOption,
} from '@salesforce/design-system-react/components/combobox';

const picklistOptions = [
	{ id: '1', label: 'Option One' },
	{ id: '2', label: 'Option Two' },
	{ id: '3', label: 'Option Three' },
	{ id: '4', label: 'Option Four' },
	{ id: '5', label: 'Option Five' },
];

// Combines `multiple` and `hasDeselect` in the readonly variant, distinct
// from the single-select `ReadonlyWithDeselect` story above.
export default function ComboboxReadonlyMultipleWithDeselect() {
	const [selection, setSelection] = useState<ComboboxOption[]>([
		picklistOptions[0],
		picklistOptions[1],
	]);

	return (
		<Combobox
			id="readonly-multiple-deselect"
			hasDeselect
			labels={{ label: 'Select Options', deselectOption: 'None' }}
			multiple
			options={picklistOptions}
			selection={selection}
			variant="readonly"
			events={{
				onSelect: (_event, { selection: newSelection }) => {
					setSelection(newSelection);
				},
				onRequestRemoveSelectedOption: (
					_event,
					{ selection: newSelection }
				) => {
					setSelection(newSelection);
				},
			}}
		/>
	);
}
