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

// The open/closed state is fully controlled via `isOpen` +
// `onRequestOpen`/`onRequestClose`, combined with `predefinedOptionsOnly`.
export default function ComboboxControlledOpenState() {
	const [inputValue, setInputValue] = useState('');
	const [selection, setSelection] = useState<ComboboxOption[]>([]);
	const [isOpen, setIsOpen] = useState(false);

	return (
		<Combobox
			id="controlled-open-state"
			isOpen={isOpen}
			labels={{ label: 'Search', placeholder: 'Search Salesforce' }}
			options={accountsWithIcons.filter(
				(account) =>
					!inputValue ||
					account.label.toLowerCase().includes(inputValue.toLowerCase())
			)}
			predefinedOptionsOnly
			selection={selection}
			value={inputValue}
			variant="inline-listbox"
			events={{
				onChange: (_event, { value }) => setInputValue(value),
				onRequestClose: () => {
					setIsOpen(false);
					setInputValue('');
				},
				onRequestOpen: () => setIsOpen(true),
				onSelect: (_event, { selection: newSelection }) => {
					setSelection(newSelection);
					setInputValue('');
					setIsOpen(false);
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
