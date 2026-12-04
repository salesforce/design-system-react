import { Fragment, useState } from 'react';

import Button from '@salesforce/design-system-react/components/button';
import Checkbox from '@salesforce/design-system-react/components/checkbox';
import ScopedNotification from '@salesforce/design-system-react/components/scoped-notification';
import SetupAssistant from '@salesforce/design-system-react/components/setup-assistant';
import SetupAssistantStep from '@salesforce/design-system-react/components/setup-assistant/step';
import ProgressBar from '@salesforce/design-system-react/components/progress-bar';
import ProgressIndicator, {
	type ProgressStep,
} from '@salesforce/design-system-react/components/progress-indicator';

// Checkbox is controlled, so the toggle action keeps its own state.
const ToggleAction = ({
	id,
	initialChecked = false,
}: {
	id: string;
	initialChecked?: boolean;
}) => {
	const [checked, setChecked] = useState(initialChecked);
	return (
		<Checkbox
			checked={checked}
			id={id}
			onChange={(event, data) => setChecked(data.checked)}
			variant="toggle"
		/>
	);
};

// In a step whose sub-steps are all complete, no sub-step is current, so
// `selectedStep` is an id that matches none of them.
const subSteps = (step: string): ProgressStep[] => [
	{
		id: `step-${step}-substep0`,
		status: 'completed',
		label: 'Turn on Lightning for all users.',
		setupAssistantAction: (
			<ToggleAction id={`step-${step}-substep0-action`} initialChecked />
		),
	},
	{
		id: `step-${step}-substep1`,
		label:
			'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
		setupAssistantAction: (
			<Button
				id={`step-${step}-substep1-action`}
				label="View in Trailhead"
				variant="link"
			/>
		),
	},
	{
		id: `step-${step}-substep2`,
		label: 'Lorem ipsum dolor sit amet, lorem ipsum dolor.',
		setupAssistantAction: (
			<Button
				id={`step-${step}-substep2-action`}
				label="Add Users"
				variant="outline-brand"
			/>
		),
	},
];

const subStepsComplete = (step: string): ProgressStep[] => [
	{
		id: `step-${step}-substep0`,
		status: 'completed',
		label: 'Turn on Lightning for all users.',
		setupAssistantAction: (
			<ToggleAction id={`step-${step}-substep0-action`} initialChecked />
		),
	},
	{
		id: `step-${step}-substep1`,
		status: 'completed',
		label:
			'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
		setupAssistantAction: (
			<Button
				id={`step-${step}-substep1-action`}
				label="View in Trailhead"
				variant="link"
			/>
		),
	},
];

const subStepsIncomplete = (step: string): ProgressStep[] => [
	{
		id: `step-${step}-substep0`,
		label: 'Turn on Lightning for all users.',
		setupAssistantAction: <ToggleAction id={`step-${step}-substep0-action`} />,
	},
	{
		id: `step-${step}-substep1`,
		label:
			'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
		setupAssistantAction: (
			<Button
				id={`step-${step}-substep1-action`}
				label="View in Trailhead"
				variant="link"
			/>
		),
	},
];

export default function SetupAssistantInACard() {
	return (
		<SetupAssistant
			id="card-setup-assistant"
			isCard
			progressBar={
				<ProgressBar
					color="success"
					id="card-setup-assistant-progress-bar"
					labels={{
						label:
							'Complete all the steps below to finish setting up Einstein Visibility',
					}}
					radius="circular"
					value={50}
				/>
			}
		>
			<SetupAssistantStep
				description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
				estimatedTime="4 mins"
				heading="Add Users to Your Org"
				id="card-step-1"
				isExpandable
				content={
					<ProgressIndicator
						id="card-step-1-progress-indicator"
						orientation="vertical"
						steps={subStepsComplete('complete')}
						selectedStep="none"
						variant="setup-assistant"
					/>
				}
				progress={100}
			/>
			<SetupAssistantStep
				description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
				estimatedTime="10 mins"
				heading="Create Profiles for Your Users"
				id="card-step-2"
				isExpandable
				content={
					<Fragment>
						<ProgressIndicator
							id="card-step-2-progress-indicator"
							orientation="vertical"
							steps={subSteps('2')}
							selectedStep={subSteps('2')[1]}
							variant="setup-assistant"
						/>
						<ScopedNotification theme="light">
							<p>
								It looks as if duplicates exist for this lead.{' '}
								<a href="#view-duplicates">View Duplicates.</a>
							</p>
						</ScopedNotification>
					</Fragment>
				}
				progress={33}
			/>
			<SetupAssistantStep
				description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
				estimatedTime="15 mins"
				heading="Learn How to Use Profiles to control Visibility"
				id="card-step-3"
				isExpandable
				content={
					<ProgressIndicator
						id="card-step-3-progress-indicator"
						orientation="vertical"
						steps={subStepsComplete('complete2')}
						selectedStep="none"
						variant="setup-assistant"
					/>
				}
				progress={100}
			/>
			<SetupAssistantStep
				description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
				estimatedTime="10 mins"
				heading="Turn on tracking for profiles"
				id="card-step-4"
				isExpandable
				content={
					<ProgressIndicator
						id="card-step-4-progress-indicator"
						orientation="vertical"
						steps={subStepsIncomplete('incomplete1')}
						selectedStep={subStepsIncomplete('incomplete1')[0]}
						variant="setup-assistant"
					/>
				}
				progress={0}
			/>
			<SetupAssistantStep
				description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
				estimatedTime="10 mins"
				heading="Setup Einstein Visibility for Admins"
				id="card-step-5"
				isExpandable
				content={
					<ProgressIndicator
						id="card-step-5-progress-indicator"
						orientation="vertical"
						steps={subStepsIncomplete('incomplete2')}
						selectedStep={subStepsIncomplete('incomplete2')[0]}
						variant="setup-assistant"
					/>
				}
				progress={0}
			/>
		</SetupAssistant>
	);
}
