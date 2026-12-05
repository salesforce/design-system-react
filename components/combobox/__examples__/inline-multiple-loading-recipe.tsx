import { useState } from 'react';
import Combobox, {
	type ComboboxOption,
} from '@salesforce/design-system-react/components/combobox';
import Icon from '@salesforce/design-system-react/components/icon';

const accounts = [
	{
		id: '1',
		label: 'Acme',
		subTitle: 'Account • San Francisco',
		category: 'account',
	},
	{
		id: '2',
		label: 'Salesforce.com, Inc.',
		subTitle: 'Account • San Francisco',
		category: 'account',
	},
	{
		id: '3',
		label: 'Global Media',
		subTitle: 'Account • New York',
		category: 'account',
	},
	{
		id: '4',
		label: 'United Partners',
		subTitle: 'Account • Chicago',
		category: 'account',
	},
	{
		id: '5',
		label: 'Edge Communications',
		subTitle: 'Account • Austin',
		category: 'account',
	},
];

const accountsWithIcons = accounts.map((account) => ({
	...account,
	icon: (
		<Icon
			assistiveText={{ label: 'Account' }}
			category="standard"
			name="account"
		/>
	),
}));

// Simulates async option loading: while `hasMenuSpinner` is active, a
// smaller "loading" subset of options is shown.
export default function ComboboxInlineMultipleLoading() {
	const [inputValue, setInputValue] = useState('');
	const [selection, setSelection] = useState<ComboboxOption[]>([]);
	const [isLoading, setIsLoading] = useState(false);

	return (
		<Combobox
			id="inline-multiple-loading"
			hasMenuSpinner={isLoading}
			labels={{ label: 'Search', placeholder: 'Search Salesforce' }}
			multiple
			options={(isLoading
				? accountsWithIcons.slice(0, 3)
				: accountsWithIcons
			).filter(
				(account) =>
					!inputValue ||
					account.label.toLowerCase().includes(inputValue.toLowerCase())
			)}
			selection={selection}
			value={inputValue}
			variant="inline-listbox"
			events={{
				onChange: (_event, { value }) => {
					setInputValue(value);
					setIsLoading(true);
					setTimeout(() => setIsLoading(false), 1000);
				},
				onSelect: (_event, { selection: newSelection }) => {
					setSelection(newSelection);
					setInputValue('');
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
