import { useState } from 'react';
import Combobox, {
	type ComboboxOption,
} from '@salesforce/design-system-react/components/combobox';
import Icon from '@salesforce/design-system-react/components/icon';
import comboboxFilterAndLimit from '@salesforce/design-system-react/components/combobox/filter';

const accounts = [
	{
		id: '1',
		label:
			'A very very very very very very very very very very very long title to show how menu width will behave',
		subTitle: 'Account • San Francisco ',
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
		label: 'Opportunities',
		subTitle: 'Opportunity • San Francisco, CA',
		category: 'account',
	},
	{
		id: '5',
		label: 'Nakatomi Investments',
		subTitle: 'Opportunity • Chicago, IL',
		category: 'opportunity',
	},
	{
		id: '6',
		label: 'Acme Landscaping',
		subTitle: '\u00A0',
		category: 'account',
	},
	{
		id: '7',
		label: 'Acme Construction',
		subTitle: 'Opportunity • Grand Marais, MN',
		category: 'opportunity',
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

export default function ComboboxBaseInheritMenuWidth() {
	const [inputValue, setInputValue] = useState('');
	const [selection, setSelection] = useState<ComboboxOption[]>([]);

	return (
		<Combobox
			id="combobox-base-inherit-menu-width"
			inheritWidthOf="menu"
			events={{
				onChange: (event, { value }) => {
					setInputValue(value);
				},
				onRequestRemoveSelectedOption: (event, data) => {
					setInputValue('');
					setSelection(data.selection);
				},
				onSubmit: (event, { value }) => {
					setInputValue('');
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
			labels={{
				label: 'Search',
				placeholder: 'Search Salesforce',
			}}
			menuMaxWidth="500px"
			multiple
			options={comboboxFilterAndLimit({
				inputValue: inputValue,
				limit: 10,
				options: accountsWithIcon,
				selection: selection,
			})}
			selection={selection}
			value={inputValue}
		/>
	);
}
