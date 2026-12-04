import { useState } from 'react';
import ButtonStateful from '@salesforce/design-system-react/components/button-stateful';
import ButtonIcon from '@salesforce/design-system-react/components/icon/button-icon';

// `isActive` is controlled: `onClick` reports the requested next value.
const IconText = () => {
	const [isActive, setIsActive] = useState(false);
	const [isInverseActive, setIsInverseActive] = useState(false);

	return (
		<div className="slds-x-small-buttons_horizontal">
			<ButtonStateful
				isActive={isActive}
				onClick={(_event, data) => setIsActive(data.isActive)}
			/>

			<div
				style={{
					backgroundColor: '#ededed',
					padding: '10px',
					display: 'inline-block',
				}}
				className="slds-m-horizontal_small"
			>
				<ButtonStateful
					isActive={isInverseActive}
					onClick={(_event, data) => setIsInverseActive(data.isActive)}
					stateOne={{ icon: <ButtonIcon name="add" />, label: 'Join' }}
					stateTwo={{ icon: <ButtonIcon name="check" />, label: 'Member' }}
					stateThree={{ icon: <ButtonIcon name="close" />, label: 'Leave' }}
				/>
			</div>
		</div>
	);
};

export default IconText;
