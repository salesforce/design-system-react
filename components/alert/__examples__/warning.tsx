import Alert from '@salesforce/design-system-react/components/alert';
import AlertContainer from '@salesforce/design-system-react/components/alert/container';

export default function AlertWarning() {
	return (
		<AlertContainer>
			<Alert
				labels={{
					heading:
						'Your browser is outdated. Your Salesforce experience may be degraded.',
					headingLink: 'More Information',
				}}
				onClickHeadingLink={() => {}}
				variant="warning"
			/>
		</AlertContainer>
	);
}
