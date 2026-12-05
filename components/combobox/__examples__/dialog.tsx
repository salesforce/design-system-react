import { useState } from 'react';
import Checkbox from '@salesforce/design-system-react/components/checkbox';
import Combobox, {
	type ComboboxOption,
} from '@salesforce/design-system-react/components/combobox';
import Popover from '@salesforce/design-system-react/components/popover';

const languages = ['English', 'German', 'Tobagonian Creole English', 'Spanish'];

export default function ComboboxDialog() {
	const [inputValue, setInputValue] = useState('Select an option');
	const [selection, setSelection] = useState<ComboboxOption[]>([]);
	const [checked, setChecked] = useState<ComboboxOption[]>([]);

	const getIsChecked = (label: string) =>
		checked.findIndex((el) => el.label === label) > -1;

	const getInputString = (options: ComboboxOption[]) => {
		if (options.length === 0) {
			return 'Select an option';
		}
		if (options.length === 1) {
			return `${options[0].label}`;
		}
		return `${options.length} options selected`;
	};

	const handleCheckboxChange = (
		targetChecked: boolean,
		id: string,
		value: string
	) => {
		const nextChecked = [...checked];
		if (targetChecked) {
			nextChecked.push({ id, label: value });
		} else {
			const valueIndex = nextChecked.findIndex((el) => el.label === value);
			nextChecked.splice(valueIndex, 1);
		}

		setInputValue(getInputString(nextChecked));
		setChecked(nextChecked);
	};

	const handleClose = () => {
		setSelection(checked.length > 0 ? checked.slice(0) : []);
	};

	return (
		<Combobox
			assistiveText={{
				popoverLabel: 'Language Options',
			}}
			id="combobox-dialog"
			errorText={
				selection.length > 2 || checked.length > 2
					? 'Only select 2 options.'
					: undefined
			}
			labels={{
				label: 'Languages',
				placeholder: inputValue,
			}}
			popover={
				<Popover
					body={
						<div>
							<fieldset className="slds-form-element">
								<legend className="slds-form-element__legend slds-form-element__label">
									Select up to 2
								</legend>
								<div className="slds-form-element__control">
									{languages.map((language, i) => (
										<Checkbox
											checked={getIsChecked(language)}
											id={`checkbox-${i}`}
											key={`checkbox-${i + 1}`}
											labels={{ label: language }}
											onChange={(e, data) => {
												handleCheckboxChange(
													data.checked,
													e.target.id,
													language
												);
											}}
										/>
									))}
								</div>
							</fieldset>
						</div>
					}
					onClose={handleClose}
				>
					{/* The combobox replaces the children with its input. */}
					{null}
				</Popover>
			}
			selection={selection}
			value={inputValue}
			variant="popover"
		/>
	);
}
