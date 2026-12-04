import { useState } from 'react';
import Radio from '@salesforce/design-system-react/components/radio';

// Radios that share a `name` form a group; the page keeps the selected value.
const RadioGroup = () => {
	const [selected, setSelected] = useState('option1');

	return (
		<fieldset className="slds-form-element">
			<legend className="slds-form-element__legend slds-form-element__label">
				Select an option
			</legend>
			<div className="slds-form-element__control">
				<Radio
					labels={{ label: 'Option 1' }}
					name="radio-group"
					value="option1"
					checked={selected === 'option1'}
					onChange={() => setSelected('option1')}
				/>
				<Radio
					labels={{ label: 'Option 2' }}
					name="radio-group"
					value="option2"
					checked={selected === 'option2'}
					onChange={() => setSelected('option2')}
				/>
				<Radio
					labels={{ label: 'Option 3' }}
					name="radio-group"
					value="option3"
					checked={selected === 'option3'}
					onChange={() => setSelected('option3')}
				/>
			</div>
		</fieldset>
	);
};

export default RadioGroup;
