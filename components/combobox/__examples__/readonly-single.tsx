import { useState } from 'react';
import Combobox, {
	type ComboboxOption,
} from '@salesforce/design-system-react/components/combobox';

const accounts = [
	{
		id: '1',
		label: 'Acme',
	},
	{
		id: '2',
		label: 'Salesforce.com, Inc.',
	},
	{
		id: '3',
		label: "Paddy's Pub",
	},
	{
		id: '4',
		label: 'Tyrell Corp',
	},
	{
		id: '5',
		label: 'Paper St. Soap Company',
	},
	{
		id: '6',
		label: 'Nakatomi Investments',
	},
	{ id: '7', label: 'Acme Landscaping' },
	{
		id: '8',
		label: 'Acme Construction',
	},
];

export default function ComboboxReadonlySingle() {
	const [inputValue, setInputValue] = useState('');
	const [selection, setSelection] = useState<ComboboxOption[]>([]);

	return (
		<Combobox
			id="combobox-readonly-single"
			events={{
				onSelect: (event, data) => {
					setInputValue('');
					setSelection(data.selection);
				},
			}}
			labels={{
				label: 'Search',
				placeholder: 'Search Salesforce',
			}}
			options={accounts}
			selection={selection}
			value={inputValue}
			variant="readonly"
		/>
	);
}
