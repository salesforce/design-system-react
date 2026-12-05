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

// Individual options can be disabled in the readonly (picklist) variant
// too, independent of `disabled` on the whole widget.
export default function ComboboxReadonlyWithDisabledOption() {
	const optionsWithDisabled = picklistOptions.map((option, index) => ({
		...option,
		disabled: index === 1 || index === 2,
	}));
	const [selection, setSelection] = useState<ComboboxOption[]>([]);

	return (
		<Combobox
			id="readonly-disabled-option"
			labels={{ label: 'Select Option' }}
			options={optionsWithDisabled}
			selection={selection}
			variant="readonly"
			events={{
				onSelect: (_event, { selection: newSelection }) => {
					setSelection(newSelection);
				},
			}}
		/>
	);
}
