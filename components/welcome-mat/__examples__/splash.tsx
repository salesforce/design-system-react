import { useState } from 'react';
import WelcomeMat from '@salesforce/design-system-react/components/welcome-mat';
import Button from '@salesforce/design-system-react/components/button';
import Checkbox from '@salesforce/design-system-react/components/checkbox';

export default function WelcomeMatSplash({
	isOpen: initialOpen = false,
}: {
	isOpen?: boolean;
}) {
	const [isOpen, setIsOpen] = useState(initialOpen);
	const [doNotShowAgain, setDoNotShowAgain] = useState(false);
	const toggleOpen = () => setIsOpen(!isOpen);

	return (
		<>
			<Button label="Open Splash WelcomeMat" onClick={toggleOpen} />
			<div style={{ position: 'relative', height: '5rem' }}>
				<div style={{ width: '20rem' }}>
					<WelcomeMat
						id="welcome-mat-splash-example"
						labels={{
							title: 'The Lightning Experience is here!',
							description:
								'Welcome to Lightning Experience, the modern, beautiful user experience from Salesforce. With a sales-and service-centric mindset, we focused on reinventing the desktop environment to better support your business processes.',
						}}
						doNotShowAgainCheckbox={
							<Checkbox
								checked={doNotShowAgain}
								onChange={(event, data) => setDoNotShowAgain(data.checked)}
								id="welcome-mat-checkbox"
								assistiveText={{
									label: `Don't show this again`,
								}}
								labels={{
									label: `Don't show this again`,
								}}
							/>
						}
						infoActions={
							<Button
								type="button"
								variant="brand"
								title="Learn More"
								label="Learn More"
								id="welcome-mat-button"
							/>
						}
						isOpen={isOpen}
						onRequestClose={toggleOpen}
						variant="splash"
					/>
				</div>
			</div>
		</>
	);
}
