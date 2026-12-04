import { useState } from 'react';
import WelcomeMat from '@salesforce/design-system-react/components/welcome-mat';
import WelcomeMatTile from '@salesforce/design-system-react/components/welcome-mat/tile';
import Button from '@salesforce/design-system-react/components/button';
import Icon from '@salesforce/design-system-react/components/icon';
import Checkbox from '@salesforce/design-system-react/components/checkbox';

export default function WelcomeMatInfoOnly({
	isOpen: initialOpen = false,
}: {
	isOpen?: boolean;
}) {
	const [isOpen, setIsOpen] = useState(initialOpen);
	const [doNotShowAgain, setDoNotShowAgain] = useState(false);
	const toggleOpen = () => setIsOpen(!isOpen);

	return (
		<>
			<Button label="Open Info Only WelcomeMat" onClick={toggleOpen} />
			<div style={{ position: 'relative', height: '5rem' }}>
				<div style={{ width: '20rem' }}>
					<WelcomeMat
						id="welcome-mat-info-only-example"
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
						variant="info-only"
					>
						<WelcomeMatTile
							title="Welcome to Salesforce!"
							description="Lorem ipsum dolor sit amet, lorem ipsum dolor sit amet."
							icon={<Icon category="utility" name="animal_and_nature" />}
							id="welcome-mat-tile-1"
							href="https://example.com"
						/>
						<WelcomeMatTile
							title="Learn About OpenCTI!"
							description="Lorem ipsum dolor sit amet, lorem ipsum dolor sit amet."
							icon={<Icon category="utility" name="call" />}
							id="welcome-mat-tile-2"
							href="https://example.com"
						/>
						<WelcomeMatTile
							title="Power Up the Utility Bar"
							description="Tap into case history or share notes with fellow agents—it all happens on the utility bar."
							icon={<Icon category="utility" name="upload" />}
							id="welcome-mat-tile-3"
							href="https://example.com"
						/>
						<WelcomeMatTile
							title="Customize your view"
							description="Tailor your cases to your team&#x27;s workflow with custom list views."
							icon={<Icon category="utility" name="magicwand" />}
							href="https://example.com"
							id="welcome-mat-tile-4"
						/>
						<WelcomeMatTile
							title="Share the Knowledge"
							description="Harness your team&#x27;s collective know-how with our powerful knowledge base."
							icon={<Icon category="utility" name="knowledge_base" />}
							href="https://example.com"
							id="welcome-mat-tile-5"
						/>
					</WelcomeMat>
				</div>
			</div>
		</>
	);
}
