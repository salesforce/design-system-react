import { useState } from 'react';
import Button from '@salesforce/design-system-react/components/button';
import Checkbox, {
	type CheckboxChangeHandler,
} from '@salesforce/design-system-react/components/checkbox';

export default function CheckboxIndeterminate() {
	const [state, setState] = useState({
		indeterminate: true,
		checked: true,
		currentStateHelper: 'Indeterminate',
	});

	const handleChange: CheckboxChangeHandler = (event, data) => {
		const checkedLabel = data.checked ? 'Checked' : 'Unchecked';
		setState({
			checked: data.checked,
			currentStateHelper: data.indeterminate ? 'Indeterminate' : checkedLabel,
			indeterminate: data.indeterminate,
		});
	};

	const changeToIndeterminate = () => {
		setState({
			currentStateHelper: 'Indeterminate',
			checked: true,
			indeterminate: true,
		});
	};

	const changeToCheck = () => {
		setState({
			currentStateHelper: 'Checked',
			checked: true,
			indeterminate: false,
		});
	};

	const changeToUnChecked = () => {
		setState({
			currentStateHelper: 'Unchecked',
			checked: false,
			indeterminate: false,
		});
	};

	return (
		<div>
			<div className="slds-button-group slds-m-bottom_medium" role="group">
				<Button onClick={changeToIndeterminate} label="Indeterminate" />
				<Button onClick={changeToCheck} label="Check" />
				<Button onClick={changeToUnChecked} label="Uncheck" />
			</div>
			<p className="slds-m-bottom_medium">
				<strong>Current State:</strong> {state.currentStateHelper}
			</p>
			<Checkbox
				id="checkbox-indeterminate-example"
				labels={{ label: 'Indeterminate Checkbox' }}
				name="checkbox-indeterminate"
				checked={state.checked}
				indeterminate={state.indeterminate}
				onChange={handleChange}
			/>
		</div>
	);
}
