import Alert from '@salesforce/design-system-react/components/alert';
import AlertContainer from '@salesforce/design-system-react/components/alert/container';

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
