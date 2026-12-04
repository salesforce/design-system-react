import { useState } from 'react';

import PillContainer from '@salesforce/design-system-react/components/pill-container';

const initialOptions = [
	{
		id: '1',
		label: 'Pill Label 1',
		title: 'Full pill label verbiage mirrored here',
	},
	{
		id: '2',
		label: 'Pill Label 2',
		title: 'Full pill label verbiage mirrored here',
	},
];

// `onRequestRemovePill` reports the removed option; the page owns `options`.
const Bare = () => {
	const [options, setOptions] = useState(initialOptions);

	return (
		<div>
			<div className="slds-p-vertical_medium">
				<h3 className="slds-text-heading_small">Static Examples</h3>
			</div>
			<div className="slds-grid slds-grid_vertical-align-start">
				<PillContainer
					id="bare-pill-container"
					options={options}
					events={{
						onRequestRemovePill: (_event, { option }) =>
							setOptions((current) =>
								current.filter((item) => item.id !== option.id)
							),
					}}
					variant="bare"
				/>
			</div>
		</div>
	);
};

export default Bare;
