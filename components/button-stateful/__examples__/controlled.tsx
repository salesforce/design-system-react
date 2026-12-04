import { useState } from 'react';
import ButtonStateful from '@salesforce/design-system-react/components/button-stateful';

// `isActive` is controlled: the page keeps it and shows it next to the button.
const Controlled = () => {
	const [isActive, setIsActive] = useState(false);

	return (
		<div>
			<p className="slds-m-bottom_small">Active: {isActive ? 'Yes' : 'No'}</p>
			<ButtonStateful
				isActive={isActive}
				onClick={(_event, data) => setIsActive(data.isActive)}
				stateOne={{ iconName: 'add', label: 'Follow' }}
				stateTwo={{ iconName: 'check', label: 'Following' }}
				stateThree={{ iconName: 'close', label: 'Unfollow' }}
			/>
		</div>
	);
};

export default Controlled;
