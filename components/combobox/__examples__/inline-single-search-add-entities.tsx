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

export default function ComboboxInlineSingleSearchAddEntities() {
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
			hasInputSpinner={isLoadingMenuItems}
			optionsSearchEntity={[
				{
					id: 'options-search-id-1',
					icon: (
						<Icon
							assistiveText={{ label: 'Search' }}
							size="x-small"
							category="utility"
							name="search"
						/>
					),
					label: 'Search in Salesforce',
				},
				{
					id: 'search-in-account-id',
					icon: (
						<Icon
							assistiveText={{ label: 'Search in Accounts' }}
							size="x-small"
							category="utility"
							name="search"
						/>
					),
					label: (searchTerm) => [
						searchTerm && searchTerm.length > 0 ? (
							<span className="slds-text-title_bold">{`"${searchTerm}" `}</span>
						) : (
							'Search '
						),
						'in Accounts',
					],
				},
			]}
			optionsAddItem={[
				{
					id: 'options-add-id-1',
					icon: (
						<Icon
							assistiveText={{ label: 'Add' }}
							category="utility"
							size="x-small"
							name="add"
						/>
					),
					label: 'New Entity',
				},
			]}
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
				onSubmit: () => {
					setInputValue('');
				},
				onSelect: () => {
					setInputValue('');
				},
			}}
			labels={{
				label: 'Search',
				placeholder: 'Search Salesforce',
			}}
			options={
				isLoadingMenuItems
					? []
					: comboboxFilterAndLimit({
							inputValue: inputValue,
							options: accountsWithIcon,
							selection: selection,
						})
			}
			selection={selection}
			value={inputValue}
			variant="inline-listbox"
		/>
	);
}
