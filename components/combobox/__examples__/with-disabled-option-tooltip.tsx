import { useState } from 'react';
import Combobox, {
	type ComboboxOption,
} from '@salesforce/design-system-react/components/combobox';
import Icon from '@salesforce/design-system-react/components/icon';
import Tooltip from '@salesforce/design-system-react/components/tooltip';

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

// A disabled option can supply its own `tooltipContent`, shown via the
// shared `tooltipMenuItemDisabled` template when that option is active.
export default function ComboboxWithDisabledOptionTooltip() {
	const optionsWithDisabledTooltips = accountsWithIcons.map(
		(account, index) => ({
			...account,
			disabled: index === 1 || index === 3,
			tooltipContent:
				index === 1
					? 'This account has been removed from the system.'
					: index === 3
						? "You don't have permission to access this account."
						: undefined,
		})
	);
	const [inputValue, setInputValue] = useState('');
	const [selection, setSelection] = useState<ComboboxOption[]>([]);

	return (
		<Combobox
			id="disabled-option-tooltip"
			labels={{ label: 'Search', placeholder: 'Search Salesforce' }}
			multiple
			options={optionsWithDisabledTooltips.filter(
				(account) =>
					!inputValue ||
					account.label.toLowerCase().includes(inputValue.toLowerCase())
			)}
			selection={selection}
			tooltipMenuItemDisabled={<Tooltip />}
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
