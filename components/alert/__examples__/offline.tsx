import { Alert, AlertContainer } from '@salesforce/design-system-react';

export default function AlertOffline() {
	return (
		<AlertContainer>
			<Alert
				labels={{
					heading: 'You are in offline mode.',
					headingLink: 'More information',
				}}
				onClickHeadingLink={() => {}}
				variant="offline"
			/>
		</AlertContainer>
	);
}
