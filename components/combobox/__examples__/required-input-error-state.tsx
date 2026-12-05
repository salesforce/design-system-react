import { useState } from 'react';
import Combobox, {
	type ComboboxOption,
} from '@salesforce/design-system-react/components/combobox';
import Icon from '@salesforce/design-system-react/components/icon';
import comboboxFilterAndLimit from '@salesforce/design-system-react/components/combobox/filter';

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
		label: "Paddy's Pub",
		subTitle: 'Account • Boston, MA',
		category: 'account',
	},
	{
		id: '4',
		label: 'Tyrell Corp',
		subTitle: 'Account • San Francisco, CA',
		category: 'account',
	},
	{
		id: '5',
		label: 'Paper St. Soap Company',
		subTitle: 'Account • Beloit, WI',
		category: 'account',
	},
	{
		id: '6',
		label: 'Nakatomi Investments',
		subTitle: 'Account • Chicago, IL',
		category: 'account',
	},
	{
		id: '7',
		label: 'Acme Landscaping',
		subTitle: '\u00A0',
		category: 'account',
	},
	{
		id: '8',
		label: 'Acme Construction',
		subTitle: 'Account • Grand Marais, MN',
		category: 'account',
	},
];

const accountsWithIcon = accounts.map((elem) => ({
	...elem,
	...{
		icon: (
			<Icon
				assistiveText={{ label: 'Account' }}
				category="standard"
				name={elem.category}
			/>
		),
	},
}));

export default function ComboboxRequiredInputErrorState() {
	const [inputValue, setInputValue] = useState('');
	const [selection, setSelection] = useState<ComboboxOption[]>([]);

	return (
		<Combobox
			aria-describedby="description-unique-id"
			id="combobox-required-error-state"
			events={{
				onChange: (event, { value }) => {
					setInputValue(value);
				},
				onRequestRemoveSelectedOption: (event, data) => {
					setInputValue('');
					setSelection(data.selection);
				},
				onSubmit: (event, { value }) => {
					setInputValue('input not found');
					setSelection([
						...selection,
						{
							id: value,
							label: value,
							icon: (
								<Icon
									assistiveText={{ label: 'Account' }}
									category="standard"
									name="account"
								/>
							),
						},
					]);
				},
				onSelect: (event, data) => {
					setInputValue('');
					setSelection(data.selection);
				},
			}}
			errorText="This field is required"
			labels={{
				label: 'Search',
				placeholder: 'Search Salesforce',
			}}
			multiple
			options={comboboxFilterAndLimit({
				inputValue: inputValue,
				limit: 10,
				options: accountsWithIcon,
				selection: selection,
			})}
			required
			selection={selection}
			value={inputValue}
		/>
	);
}
