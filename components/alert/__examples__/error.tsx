import { Alert, AlertContainer, Icon } from '@salesforce/design-system-react';

export default function AlertError() {
	return (
		<AlertContainer>
			<Alert
				icon={<Icon category="utility" name="error" />}
				labels={{
					heading:
						'Your browser is currently not supported. Your Salesforce may be degraded.',
					headingLink: 'More Information',
				}}
				onClickHeadingLink={() => {}}
				variant="error"
			/>
		</AlertContainer>
	);
}
