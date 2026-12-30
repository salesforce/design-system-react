// Reject: never stores the selection, so the page never shows it. The tests must fail.
// expect: Unable to find an element with the text: Selected: Acme
import { useState } from 'react';
import { Combobox, type ComboboxOption } from '@salesforce/design-system-react';

const options: ComboboxOption[] = [
	{ id: 'acme', label: 'Acme' },
	{ id: 'globex', label: 'Globex' },
	{ id: 'initech', label: 'Initech' },
];

export default function Solution() {
	const [selection] = useState<ComboboxOption[]>([]);
	// An option label can also be a render function, so narrow it to a string.
	const label = selection[0]?.label;
	return (
		<div>
			<Combobox
				id="account"
				labels={{ label: 'Account' }}
				options={options}
				selection={selection}
				variant="readonly"
				events={{
					onSelect: () => {},
				}}
			/>
			<p>Selected: {typeof label === 'string' ? label : 'none'}</p>
		</div>
	);
}
