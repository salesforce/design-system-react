import { useState } from 'react';
import Avatar from '@salesforce/design-system-react/components/avatar';
import PillContainer from '@salesforce/design-system-react/components/pill-container';

const initialOptions = [
	{
		avatar: (
			<Avatar
				imgSrc="https://lightningdesignsystem.com/assets/images/avatar1.jpg"
				title="User 1"
				variant="user"
			/>
		),
		id: '1',
		label: 'Pill Label 1',
		title: 'Full pill label verbiage mirrored here',
	},
	{
		avatar: (
			<Avatar
				imgSrc="https://lightningdesignsystem.com/assets/images/avatar2.jpg"
				title="User 2"
				variant="user"
			/>
		),
		id: '2',
		label: 'Pill Label 2',
		title: 'Full pill label verbiage mirrored here',
	},
];

// `onRequestRemovePill` reports the removed option; the page owns `options`.
const WithAvatars = () => {
	const [options, setOptions] = useState(initialOptions);

	return (
		<div>
			<div className="slds-p-vertical_medium">
				<h3 className="slds-text-heading_small">Static Examples</h3>
			</div>
			<div className="slds-grid slds-grid_vertical-align-start">
				<PillContainer
					id="pill-container-with-avatars"
					options={options}
					events={{
						onRequestRemovePill: (_event, { option }) =>
							setOptions((current) =>
								current.filter((item) => item.id !== option.id)
							),
					}}
				/>
			</div>
		</div>
	);
};

export default WithAvatars;
