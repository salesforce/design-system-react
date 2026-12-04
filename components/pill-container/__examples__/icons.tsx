import { useState } from 'react';
import Icon from '@salesforce/design-system-react/components/icon';
import PillContainer from '@salesforce/design-system-react/components/pill-container';

const initialOptions = [
	{
		icon: <Icon category="standard" name="account" title="Account" />,
		id: '1',
		label: 'Pill Label 1',
		title: 'Full pill label verbiage mirrored here',
	},
	{
		icon: <Icon category="standard" name="case" title="Case" />,
		id: '2',
		label: 'Pill Label 2',
		title: 'Full pill label verbiage mirrored here',
	},
	{
		icon: <Icon category="utility" name="retweet" title="Retweet" />,
		id: '3',
		label: 'Pill Label 3',
		title: 'Full pill label verbiage mirrored here',
	},
	{
		icon: <Icon category="standard" name="solution" title="Solution" />,
		id: '4',
		label: 'Pill Label 4',
		title: 'Full pill label verbiage mirrored here',
	},
	{
		icon: (
			<Icon
				category="standard"
				name="custom_notification"
				title="Custom Notification"
			/>
		),
		id: '5',
		label: 'Pill Label 5',
		title: 'Full pill label verbiage mirrored here',
	},
	{
		icon: <Icon category="standard" name="email" title="Email" />,
		id: '6',
		label: 'Pill Label 6',
		title: 'Full pill label verbiage mirrored here',
	},
	{
		icon: <Icon category="standard" name="endorsement" title="Endorsement" />,
		id: '7',
		label: 'Pill Label 7',
		title: 'Full pill label verbiage mirrored here',
	},
	{
		icon: <Icon category="standard" name="recent" title="Recent" />,
		id: '8',
		label: 'Pill Label 8',
		title: 'Full pill label verbiage mirrored here',
	},
	{
		icon: <Icon category="custom" name="custom31" title="Custom 31" />,
		id: '9',
		label: 'Pill Label 9',
		title: 'Full pill label verbiage mirrored here',
	},
];

// Each option takes an `icon`; `onRequestRemovePill` reports the removed option.
const Icons = () => {
	const [options, setOptions] = useState(initialOptions);

	return (
		<div>
			<div className="slds-p-vertical_medium">
				<h3 className="slds-text-heading_small">Static Examples</h3>
			</div>
			<div className="slds-grid slds-grid_vertical-align-start">
				<PillContainer
					id="pill-container-with-icons"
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

export default Icons;
