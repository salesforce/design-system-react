// Reject: passes one option, not an array, to `selection`. tsc must fail.
// expect: Type 'ComboboxOption' is not assignable to type 'ComboboxOption[]'
import { useState } from 'react';
import { Combobox, type ComboboxOption } from '@salesforce/design-system-react';

const options: ComboboxOption[] = [
	{ id: 'acme', label: 'Acme' },
	{ id: 'globex', label: 'Globex' },
	{ id: 'initech', label: 'Initech' },
];

export default function Solution() {
	const [selection, setSelection] = useState<ComboboxOption[]>([]);
	// An option label can also be a render function, so narrow it to a string.
	const label = selection[0]?.label;
	return (
		<div>
			<Combobox
				id="account"
				labels={{ label: 'Account' }}
				options={options}
				selection={selection[0]}
				variant="readonly"
				events={{
					onSelect: (_event, data) => setSelection(data.selection),
				}}
			/>
			<p>Selected: {typeof label === 'string' ? label : 'none'}</p>
		</div>
	);
}
