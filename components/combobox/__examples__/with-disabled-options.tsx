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

// Individual options can be disabled via `disabled: true`; they render
// dimmed and are not selectable, while the rest stay interactive.
export default function ComboboxWithDisabledOptions() {
	const optionsWithDisabled = accountsWithIcons.map((account, index) => ({
		...account,
		disabled: index === 1 || index === 3,
	}));
	const [inputValue, setInputValue] = useState('');
	const [selection, setSelection] = useState<ComboboxOption[]>([]);

	return (
		<Combobox
			id="disabled-options"
			labels={{ label: 'Search', placeholder: 'Search Salesforce' }}
			multiple
			options={optionsWithDisabled.filter(
				(account) =>
					!inputValue ||
					account.label.toLowerCase().includes(inputValue.toLowerCase())
			)}
			selection={selection}
			value={inputValue}
			events={{
				onChange: (_event, { value }) => setInputValue(value),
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
