import { useState } from 'react';
import Filter from '@salesforce/design-system-react/components/filter';
import Combobox, {
	type ComboboxItemOption,
	type ComboboxOption,
} from '@salesforce/design-system-react/components/combobox';

const options: ComboboxItemOption[] = [
	{ id: '1', label: 'All Products', value: 'all-products' },
	{ id: '2', label: 'All Wackamoles', value: 'all-Wackamoles' },
];

// The combobox selection is the pending choice. `onChange` (the filter's
// popover closing) makes it the filter's predicate, and `onRemove` hides it.
const ErrorFilter = () => {
	const [isActive, setIsActive] = useState(true);
	const [selection, setSelection] = useState<ComboboxOption[]>([options[0]]);
	const [predicate, setPredicate] = useState<string | undefined>(
		'All Products'
	);

	if (!isActive) return null;

	const filter = (
		<Filter
			errorLabel="Error Message"
			id="sample-panel-filtering-show-me"
			isError
			onChange={() => {
				const label = selection[0]?.label;
				setPredicate(typeof label === 'string' ? label : undefined);
			}}
			onRemove={() => setIsActive(false)}
			property="Show Me"
			predicate={predicate}
		>
			<Combobox
				events={{
					onSelect: (event, data) => setSelection(data.selection),
				}}
				labels={{
					label: 'Show Me',
					placeholder: 'Select record type',
				}}
				menuPosition="relative"
				options={options}
				selection={selection}
				variant="readonly"
			/>
		</Filter>
	);
	return (
		<div>
			{filter}
			<p
				id="sample-panel-filtering-show-me-error"
				className="slds-text-color_error slds-m-top_xx-small"
			>
				Error Message
			</p>
		</div>
	);
};

export default ErrorFilter;
