import Alert from '@salesforce/design-system-react/components/alert';
import AlertContainer from '@salesforce/design-system-react/components/alert/container';
import Icon from '@salesforce/design-system-react/components/icon';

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
