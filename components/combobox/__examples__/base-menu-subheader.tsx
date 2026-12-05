import { useState } from 'react';
import Combobox, {
	type ComboboxOption,
} from '@salesforce/design-system-react/components/combobox';
import Icon from '@salesforce/design-system-react/components/icon';
import comboboxFilterAndLimit from '@salesforce/design-system-react/components/combobox/filter';
import comboboxAddSubheadings from '@salesforce/design-system-react/components/combobox/add-subheadings';

const subheadings = [
	{
		id: 'account',
		label: 'Accounts',
		type: 'separator',
	},
	{
		id: 'opportunity',
		label: 'Opportunities',
		type: 'separator',
	},
];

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
		label: 'Vandelay Industries',
		subTitle: 'Account • San Francisco, CA',
		category: 'account',
	},
	{
		id: '6',
		label: 'Nakatomi Investments',
		subTitle: 'Opportunity • Chicago, IL',
		category: 'opportunity',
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

export default function ComboboxBaseMenuSubheader() {
	const [inputValue, setInputValue] = useState('');
	const [selection, setSelection] = useState<ComboboxOption[]>([]);

	return (
		<Combobox
			id="combobox-base-menu-subheader"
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
			multiple
			options={comboboxAddSubheadings({
				subheadings,
				filteredOptions: comboboxFilterAndLimit({
					inputValue: inputValue,
					limit: 10,
					options: accountsWithIcon,
					selection: selection,
				}),
			})}
			selection={selection}
			value={inputValue}
		/>
	);
}
