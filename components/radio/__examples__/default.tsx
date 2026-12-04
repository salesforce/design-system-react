import { useState } from 'react';
import Radio from '@salesforce/design-system-react/components/radio';

// Radio is controlled: keep `checked` in state and update it from `onChange`.
const Default = () => {
	const [checked, setChecked] = useState(false);

	return (
		<Radio
			id="radioId1"
			labels={{ label: 'Radio Label' }}
			checked={checked}
			onChange={(_event, data) => setChecked(data.checked)}
		/>
	);
};

export default Default;
