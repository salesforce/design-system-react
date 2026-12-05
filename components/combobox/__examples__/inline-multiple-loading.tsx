import { useState } from 'react';

// Deprecated: `variant="inline-listbox"` with `multiple`. Use `variant="base"`
// with `multiple` (see base.tsx), which lists the selections after the input.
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
	{ id: '7', label: 'Acme Landscaping', category: 'account' },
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

export default function ComboboxInlineMultipleLoading() {
	const [inputValue, setInputValue] = useState('');
	const [isLoadingMenuItems, setIsLoadingMenuItems] = useState(false);
	const [selection, setSelection] = useState<ComboboxOption[]>([]);

	const delayOptionsLoad = () => {
		// A promise should be used here for asynchronous callbacks
		setTimeout(() => {
			setIsLoadingMenuItems(false);
		}, 1000);
	};

	return (
		<Combobox
			id="combobox-unique-id"
			events={{
				onChange: (event, { value }) => {
					setInputValue(value);
					setIsLoadingMenuItems(true);
					delayOptionsLoad();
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
			options={
				isLoadingMenuItems
					? comboboxFilterAndLimit({
							inputValue: inputValue,
							options: accountsWithIcon.slice(0, 3),
							selection: selection,
						})
					: comboboxFilterAndLimit({
							inputValue: inputValue,
							options: accountsWithIcon,
							selection: selection,
						})
			}
			selection={selection}
			value={inputValue}
			variant="inline-listbox"
			hasMenuSpinner={isLoadingMenuItems}
		/>
	);
}
