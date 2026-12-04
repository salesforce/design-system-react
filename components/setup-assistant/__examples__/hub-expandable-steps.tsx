import { Fragment, useState } from 'react';

import Button from '@salesforce/design-system-react/components/button';
import Checkbox from '@salesforce/design-system-react/components/checkbox';
import ScopedNotification from '@salesforce/design-system-react/components/scoped-notification';
import SetupAssistant from '@salesforce/design-system-react/components/setup-assistant';
import SetupAssistantStep from '@salesforce/design-system-react/components/setup-assistant/step';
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

// Step two's sub-steps complete in order. Its progress and selected
// sub-step follow from which sub-steps are complete.
const HubExpandableSteps = () => {
	const [expandedSteps, setExpandedSteps] = useState<Record<number, boolean>>({
		1: true,
	});
	const [completed, setCompleted] = useState([false, false, false]);

	const toggleSubStepCompletion = (index: number, isComplete: boolean) => {
		const next = [...completed];
		next[index] = isComplete;
		setCompleted(next);
	};

	const stepTwoSubSteps: ProgressStep[] = [
		{
			id: 0,
			status: completed[0] ? 'completed' : undefined,
			label: 'Turn on Lightning for all users.',
			setupAssistantAction: (
				<Checkbox
					checked={completed[0]}
					id="substep-0-action"
					onChange={(event, data) => {
						toggleSubStepCompletion(0, data.checked);
					}}
					variant="toggle"
				/>
			),
		},
		{
			id: 1,
			status: completed[1] ? 'completed' : undefined,
			label:
				'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
			setupAssistantAction: (
				<Button
					disabled={!completed[0]}
					id="substep-1-action"
					onClick={() => toggleSubStepCompletion(1, !completed[1])}
					label="View in Trailhead"
					variant="link"
				/>
			),
		},
		{
			id: 2,
			status: completed[2] ? 'completed' : undefined,
			label: 'Lorem ipsum dolor sit amet, lorem ipsum dolor.',
			setupAssistantAction: (
				<Button
					disabled={!completed[0] || !completed[1]}
					id="substep-2-action"
					onClick={() => toggleSubStepCompletion(2, !completed[2])}
					label="Add Users"
					variant="outline-brand"
				/>
			),
		},
	];
	const stepTwoProgress = Math.ceil(
		(completed.filter(Boolean).length / stepTwoSubSteps.length) * 100
	);
	const stepTwoSelectedSubStep =
		stepTwoSubSteps.find((step, i) => !completed[i])?.id ?? 'none';

	return (
		<SetupAssistant
			id="hub-expandable-steps-setup-assistant"
			onStepToggleIsOpen={(event, data) => {
				setExpandedSteps({ ...expandedSteps, [data.index]: data.isOpen });
			}}
		>
			<SetupAssistantStep
				description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
				estimatedTime="4 mins"
				heading="Add Users to Your Org"
				id="hub-expandable-step-1"
				isExpandable
				isOpen={expandedSteps[0] || false}
				content={
					<ProgressIndicator
						id="hub-expandable-step-1-progress-indicator"
						orientation="vertical"
						steps={subStepsComplete('complete1')}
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
				id="hub-expandable-step-2"
				isExpandable
				isOpen={expandedSteps[1] || false}
				content={
					<Fragment>
						<ProgressIndicator
							id="hub-expandable-step-2-progress-indicator"
							orientation="vertical"
							steps={stepTwoSubSteps}
							selectedStep={stepTwoSelectedSubStep}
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
				progress={stepTwoProgress}
			/>
			<SetupAssistantStep
				description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
				estimatedTime="15 mins"
				heading="Learn How to Use Profiles to control Visibility"
				id="hub-expandable-step-3"
				isExpandable
				isOpen={expandedSteps[2] || false}
				content={
					<ProgressIndicator
						id="hub-expandable-step-3-progress-indicator"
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
				id="hub-expandable-step-4"
				isExpandable
				isOpen={expandedSteps[3] || false}
				content={
					<ProgressIndicator
						id="hub-expandable-step-4-progress-indicator"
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
				id="hub-expandable-step-5"
				isExpandable
				isOpen={expandedSteps[4] || false}
				content={
					<ProgressIndicator
						id="hub-expandable-step-5-progress-indicator"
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
};

export default HubExpandableSteps;
