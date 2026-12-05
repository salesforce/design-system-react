import { useState } from 'react';
import Combobox, {
	type ComboboxOption,
} from '@salesforce/design-system-react/components/combobox';

// Limits the number of visible menu items before the menu scrolls, via
// `menuItemVisibleLength`.
export default function ComboboxWithScrollableMenu() {
	const manyOptions = Array.from({ length: 15 }, (_, index) => ({
		id: `option-${index}`,
		label: `Option ${index + 1}`,
	}));
	const [inputValue, setInputValue] = useState('');
	const [selection, setSelection] = useState<ComboboxOption[]>([]);

	return (
		<Combobox
			id="scrollable-menu"
			labels={{ label: 'Search', placeholder: 'Search Options' }}
			menuItemVisibleLength={5}
			options={manyOptions.filter(
				(option) =>
					!inputValue ||
					option.label.toLowerCase().includes(inputValue.toLowerCase())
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
