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

export default function ComboboxReadonlyDisabled() {
	const [selection] = useState<ComboboxOption[]>([picklistOptions[1]]);

	return (
		<Combobox
			id="readonly-disabled"
			labels={{ label: 'Select Option' }}
			options={picklistOptions}
			selection={selection}
			disabled
			variant="readonly"
		/>
	);
}
