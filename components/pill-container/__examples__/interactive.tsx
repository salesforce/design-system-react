import { useState } from 'react';
import PillContainer from '@salesforce/design-system-react/components/pill-container';

const initialOptions = [
	{ id: '1', label: 'Acme', title: 'Acme Corporation' },
	{ id: '2', label: 'Salesforce.com', title: 'Salesforce.com, Inc.' },
	{ id: '3', label: 'Globex', title: 'Globex Corporation' },
];

// The page owns `options`: removing a pill removes its option.
const Interactive = () => {
	const [options, setOptions] = useState(initialOptions);

	return (
		<PillContainer
			options={options}
			events={{
				onClickPill: () => undefined,
				onRequestRemovePill: (_event, { index }) => {
					setOptions((prev) => prev.filter((_, i) => i !== index));
				},
			}}
		/>
	);
};

export default Interactive;
