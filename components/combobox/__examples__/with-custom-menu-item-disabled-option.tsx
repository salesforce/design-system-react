import { useState } from 'react';
import Combobox, {
	type ComboboxItemOption,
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

const renderEntityMenuItem = ({
	option,
}: {
	option: Pick<ComboboxItemOption, 'label' | 'subTitle' | 'disabled'>;
}) => (
	<span>
		<span
			className={`slds-listbox__option-text slds-listbox__option-text_entity${
				option.disabled ? ' slds-disabled-text' : ''
			}`}
		>
			{option.label}
		</span>
		<span
			className={`slds-listbox__option-meta slds-listbox__option-meta_entity${
				option.disabled ? ' slds-disabled-text' : ''
			}`}
		>
			{option.subTitle || ' '}
		</span>
	</span>
);

// A custom menu item renderer combined with a disabled option — confirms
// `disabled` styling/behavior still applies when `renderMenuItem` is set.
export default function ComboboxWithCustomMenuItemDisabledOption() {
	const optionsWithDisabled = accountsWithIcons.map((account, index) => ({
		...account,
		disabled: index === 1 || index === 2,
	}));
	const [inputValue, setInputValue] = useState('');
	const [selection, setSelection] = useState<ComboboxOption[]>([]);

	return (
		<Combobox
			id="custom-menu-item-disabled"
			labels={{ label: 'Search', placeholder: 'Search Salesforce' }}
			multiple
			renderMenuItem={renderEntityMenuItem}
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
