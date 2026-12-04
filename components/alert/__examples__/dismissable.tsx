import { useState } from 'react';
import Alert from '@salesforce/design-system-react/components/alert';
import AlertContainer from '@salesforce/design-system-react/components/alert/container';
import Icon from '@salesforce/design-system-react/components/icon';

export default function AlertDismissable() {
	const [isOpen, setIsOpen] = useState(true);

	return isOpen ? (
		<AlertContainer>
			<Alert
				dismissible
				icon={<Icon category="utility" name="user" />}
				labels={{
					heading: 'Logged in as John Smith (johnsmith@acme.com).',
					headingLink: 'Log out',
				}}
				onClickHeadingLink={() => {}}
				onRequestClose={() => setIsOpen(false)}
			/>
		</AlertContainer>
	) : null;
}
