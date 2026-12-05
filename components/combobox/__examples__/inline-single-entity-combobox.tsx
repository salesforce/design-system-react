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
	{ id: '7', label: 'Acme Landscaping', category: 'account' },
	{
		id: '8',
		label: 'Acme Construction',
		subTitle: 'Account • Grand Marais, MN',
		category: 'account',
	},
];
const entities: ComboboxOption[] = [
	{
		id: '0',
		label: 'Suggested for you',
		type: 'separator',
	},
	{
		id: '1',
		label: 'All',
	},
	{
		id: '2',
		label: 'Accounts',
	},
	{
		id: '3',
		label: 'Analytics',
	},
	{
		id: '4',
		label: 'Approvals',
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
const entityWithIcon: ComboboxOption[] = entities.map((elem) =>
	elem.type === undefined
		? {
				...elem,
				icon: (
					<Icon
						assistiveText={{ label: 'Socialshare' }}
						category="utility"
						name="socialshare"
					/>
				),
			}
		: elem
);

export default function ComboboxInlineSingleEntityCombobox() {
	const [inputValue, setInputValue] = useState('');
	const [entityInputValue, setEntityInputValue] = useState('');
	const [selection, setSelection] = useState<ComboboxOption[]>([]);
	const [entitySelection, setEntitySelection] = useState<ComboboxOption[]>([
		entities[1],
	]);

	const entityCombobox = () => (
		<Combobox
			assistiveText={{ label: 'Filter Search by:' }}
			id="combobox-new-unique-id"
			events={{
				onChange: (event, { value }) => {
					setEntityInputValue(value);
				},
				onRequestRemoveSelectedOption: (event, data) => {
					setEntityInputValue('');
					setEntitySelection(data.selection);
				},
				onSubmit: (event, { value }) => {
					setEntityInputValue('');
					setEntitySelection([
						...entitySelection,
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
					setEntityInputValue('');
					setEntitySelection(data.selection);
				},
			}}
			options={comboboxFilterAndLimit({
				inputValue: entityInputValue,
				options: entityWithIcon,
				selection: entitySelection,
			})}
			selection={entitySelection}
			value={entityInputValue}
			variant="readonly"
		/>
	);

	return (
		<Combobox
			id="combobox-unique-id"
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
			options={comboboxFilterAndLimit({
				inputValue: inputValue,
				options: accountsWithIcon,
				selection: selection,
			})}
			selection={selection}
			value={inputValue}
			variant="inline-listbox"
			entityCombobox={entityCombobox()}
		/>
	);
}
