import { Fragment, useState } from 'react';
import WelcomeMat from '@salesforce/design-system-react/components/welcome-mat';
import WelcomeMatTile from '@salesforce/design-system-react/components/welcome-mat/tile';
import WelcomeMatInfoBadge from '@salesforce/design-system-react/components/welcome-mat/info-badge';
import Button from '@salesforce/design-system-react/components/button';
import Icon from '@salesforce/design-system-react/components/icon';

export default function WelcomeMatTrailheadComplete({
	isOpen: initialOpen = false,
}: {
	isOpen?: boolean;
}) {
	const [isOpen, setIsOpen] = useState(initialOpen);
	const toggleOpen = () => setIsOpen(!isOpen);

	return (
		<>
			<Button label="Open Trailhead Complete WelcomeMat" onClick={toggleOpen} />
			<div style={{ position: 'relative', height: '5rem' }}>
				<div style={{ width: '20rem' }}>
					<WelcomeMat
						id="welcome-mat-trailhead-complete-example"
						labels={{
							title: 'The Lightning Experience is here!',
							description:
								'Welcome to Lightning Experience, the modern, beautiful user experience from Salesforce. With a sales-and service-centric mindset, we focused on reinventing the desktop environment to better support your business processes.',
						}}
						infoBadge={
							<WelcomeMatInfoBadge
								image="/assets/images/welcome-mat/trailhead_badge@2x.png"
								completeActions={
									<Fragment>
										<p>Cha-ching! You earned the badge.</p>
										<Button
											className="slds-m-top_medium"
											type="button"
											variant="brand"
											id="welcome-mat-trailblazer-button"
											title="View on your Trailblazer Profile"
											label="View on your Trailblazer Profile"
										/>
									</Fragment>
								}
							>
								<p>
									<strong>Lightning Explorer</strong>
								</p>
							</WelcomeMatInfoBadge>
						}
						isOpen={isOpen}
						onRequestClose={toggleOpen}
						variant="trailhead-connected"
					>
						<WelcomeMatTile
							title="Welcome to Salesforce!"
							description="Lorem ipsum dolor sit amet, lorem ipsum dolor sit amet."
							icon={<Icon category="utility" name="animal_and_nature" />}
							href="https://example.com"
							id="welcome-mat-tile-1"
							isComplete
						/>
						<WelcomeMatTile
							title="Learn About OpenCTI!"
							description="Lorem ipsum dolor sit amet, lorem ipsum dolor sit amet."
							icon={<Icon category="utility" name="call" />}
							href="https://example.com"
							id="welcome-mat-tile-2"
							isComplete
						/>
						<WelcomeMatTile
							title="Power Up the Utility Bar"
							description="Tap into case history or share notes with fellow agents—it all happens on the utility bar."
							href="https://example.com"
							id="welcome-mat-tile-3"
							icon={<Icon category="utility" name="upload" />}
							isComplete
						/>
						<WelcomeMatTile
							title="Customize your view"
							description="Tailor your cases to your team&#x27;s workflow with custom list views."
							href="https://example.com"
							id="welcome-mat-tile-4"
							icon={<Icon category="utility" name="magicwand" />}
							isComplete
						/>
						<WelcomeMatTile
							title="Share the Knowledge"
							description="Harness your team&#x27;s collective know-how with our powerful knowledge base."
							href="https://example.com"
							id="welcome-mat-tile-5"
							icon={<Icon category="utility" name="knowledge_base" />}
							isComplete
						/>
					</WelcomeMat>
				</div>
			</div>
		</>
	);
}
