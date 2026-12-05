import { useState } from 'react';
import Input from '@salesforce/design-system-react/components/input';

// `value` is controlled: keep it in state and update it from `onChange`.
const Controlled = () => {
	const [value, setValue] = useState('');
	return (
		<div>
			<Input
				id="controlled-input"
				label="Controlled Input"
				value={value}
				onChange={(event, data) => setValue(data.value)}
				placeholder="Type something..."
			/>
			<p className="slds-m-top_small slds-text-body_small">
				Current value: {value || '(empty)'}
			</p>
		</div>
	);
};

export default Controlled;
