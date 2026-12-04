import { useState } from 'react';
import Radio from '@salesforce/design-system-react/components/radio';

const Disabled = () => {
	const [checked, setChecked] = useState(false);

	return (
		<Radio
			id="radioId2"
			labels={{ label: 'Radio Label' }}
			disabled
			checked={checked}
			onChange={(_event, data) => setChecked(data.checked)}
		/>
	);
};

export default Disabled;
