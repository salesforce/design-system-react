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

// Adds `optionsSearchEntity` (search-elsewhere shortcuts) and
// `optionsAddItem` (create-new-entity shortcut) footer rows to the menu.
// Choosing one fires `events.onSelectActionItem`, not `onSelect`.
export default function ComboboxSearchAndAddEntities() {
	const [inputValue, setInputValue] = useState('');
	const [selection, setSelection] = useState<ComboboxOption[]>([]);

	return (
		<Combobox
			id="search-add-entities"
			labels={{ label: 'Search', placeholder: 'Search Salesforce' }}
			optionsAddItem={[
				{
					id: 'add-new-entity',
					icon: (
						<Icon
							assistiveText={{ label: 'Add' }}
							category="utility"
							name="add"
							size="x-small"
						/>
					),
					label: 'New Entity',
				},
			]}
			optionsSearchEntity={[
				{
					id: 'search-in-salesforce',
					icon: (
						<Icon
							assistiveText={{ label: 'Search' }}
							category="utility"
							name="search"
							size="x-small"
						/>
					),
					label: 'Search in Salesforce',
				},
				{
					id: 'search-in-accounts',
					icon: (
						<Icon
							assistiveText={{ label: 'Search in Accounts' }}
							category="utility"
							name="search"
							size="x-small"
						/>
					),
					label: 'Search in Accounts',
				},
			]}
			options={accountsWithIcons.filter(
				(account) =>
					!inputValue ||
					account.label.toLowerCase().includes(inputValue.toLowerCase())
			)}
			selection={selection}
			value={inputValue}
			variant="inline-listbox"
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
