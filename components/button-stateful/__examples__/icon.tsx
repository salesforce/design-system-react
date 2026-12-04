import { useState } from 'react';
import ButtonStateful from '@salesforce/design-system-react/components/button-stateful';
import ButtonIcon from '@salesforce/design-system-react/components/icon/button-icon';

// `isActive` is controlled: flip it in `onClick`.
const Icon = () => {
	const [isActive, setIsActive] = useState(false);

	return (
		<ButtonStateful
			assistiveText={{ icon: isActive ? 'liked' : 'not liked' }}
			aria-pressed={isActive}
			icon={<ButtonIcon name="like" size="medium" />}
			isActive={isActive}
			onClick={() => setIsActive(!isActive)}
			variant="icon-filled"
		/>
	);
};

export default Icon;
