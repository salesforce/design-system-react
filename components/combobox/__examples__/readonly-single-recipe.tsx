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

export default function ComboboxReadonlySingle() {
	const [selection, setSelection] = useState<ComboboxOption[]>([]);

	return (
		<Combobox
			id="readonly-single"
			labels={{ label: 'Select Option' }}
			options={picklistOptions}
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
