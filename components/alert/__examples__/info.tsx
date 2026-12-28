import { Alert, AlertContainer, Icon } from '@salesforce/design-system-react';

export default function AlertInfo() {
	return (
		<AlertContainer>
			<Alert
				icon={<Icon category="utility" name="user" />}
				labels={{
					heading: 'Logged in as John Smith (johnsmith@acme.com).',
					headingLink: 'Log out',
				}}
				onClickHeadingLink={() => {}}
			/>
		</AlertContainer>
	);
}
