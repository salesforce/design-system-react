import { Alert, AlertContainer } from '@salesforce/design-system-react';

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
