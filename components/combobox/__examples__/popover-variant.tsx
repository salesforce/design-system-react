import { useState } from 'react';
import Combobox from '@salesforce/design-system-react/components/combobox';
import Checkbox from '@salesforce/design-system-react/components/checkbox';
import Popover from '@salesforce/design-system-react/components/popover';

const languages = ['English', 'German', 'Tobagonian Creole English', 'Spanish'];

// The `popover` variant renders a `Popover` (dialog) instead of a listbox
// menu, letting arbitrary content — here, a set of checkboxes — drive
// selection. Selection is only committed to the input when the popover
// closes via "OK" (not "Cancel").
export default function ComboboxPopoverVariant() {
	const [selection, setSelection] = useState<{ id: string; label: string }[]>(
		[]
	);
	const [checked, setChecked] = useState<{ id: string; label: string }[]>([]);

	const getInputString = (options: typeof selection) => {
		if (options.length === 0) return 'Select an option';
		if (options.length === 1) return options[0].label;
		return `${options.length} options selected`;
	};

	return (
		<Combobox
			id="combobox-popover"
			assistiveText={{ popoverLabel: 'Language Options' }}
			labels={{ label: 'Languages', placeholder: getInputString(selection) }}
			popover={
				<Popover
					body={
						<fieldset className="slds-form-element">
							<legend className="slds-form-element__legend slds-form-element__label">
								Select up to 2
							</legend>
							<div className="slds-form-element__control">
								{languages.map((language, index) => (
									<Checkbox
										checked={checked.some(
											(option) => option.label === language
										)}
										id={`popover-checkbox-${index}`}
										key={language}
										labels={{ label: language }}
										onChange={(_event, { checked: isChecked }) => {
											setChecked((previous) =>
												isChecked
													? [
															...previous,
															{
																id: `popover-checkbox-${index}`,
																label: language,
															},
														]
													: previous.filter(
															(option) => option.label !== language
														)
											);
										}}
									/>
								))}
							</div>
						</fieldset>
					}
					onClose={(
						_event,
						{ trigger }: { componentWillUnmount?: boolean; trigger?: string }
					) => {
						if (trigger === 'cancel') {
							setChecked(selection);
						} else {
							setSelection(checked);
						}
					}}
				>
					{/* The combobox replaces the children with its input. */}
					{null}
				</Popover>
			}
			selection={selection}
			value={getInputString(selection)}
			variant="popover"
		/>
	);
}
