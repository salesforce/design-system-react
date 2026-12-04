import { Fragment, useState } from 'react';
import Button from '@salesforce/design-system-react/components/button';
import Checkbox from '@salesforce/design-system-react/components/checkbox';
import ProgressIndicator, {
	type ProgressStep,
} from '@salesforce/design-system-react/components/progress-indicator';
import ScopedNotification from '@salesforce/design-system-react/components/scoped-notification';
import SetupAssistant from '@salesforce/design-system-react/components/setup-assistant';
import SetupAssistantStep from '@salesforce/design-system-react/components/setup-assistant/step';

const description =
	'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.';

// Expandable steps with a large progress icon on the left and interactive
// sub-step actions (toggle, link, button) on the right. A vertical
// ProgressIndicator with the `setup-assistant` variant renders them.
// In a step whose sub-steps are all complete, no sub-step is current, so
// `selectedStep` is an id that matches none of them.
const buildSubSteps = ({
	toggleChecked,
	onToggle,
	status,
}: {
	toggleChecked: boolean;
	onToggle?: (checked: boolean) => void;
	status?: ProgressStep['status'];
}): ProgressStep[] => [
	{
		id: 'substep-0',
		status,
		label: 'Turn on Lightning for all users.',
		setupAssistantAction: (
			<Checkbox
				id="substep-0-action"
				checked={toggleChecked}
				labels={{ toggleEnabled: 'Enabled', toggleDisabled: 'Disabled' }}
				onChange={(event, data) => onToggle?.(data.checked)}
				variant="toggle"
			/>
		),
	},
	{
		id: 'substep-1',
		status,
		label:
			'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
		setupAssistantAction: (
			<Button id="substep-1-action" label="View in Trailhead" variant="link" />
		),
	},
	{
		id: 'substep-2',
		status,
		label: 'Lorem ipsum dolor sit amet, lorem ipsum dolor.',
		setupAssistantAction: (
			<Button id="substep-2-action" label="Add Users" variant="outline-brand" />
		),
	},
];

export default function SetupAssistantExpandableSteps() {
	const [openStep, setOpenStep] = useState<number | null>(1);
	const [toggleChecked, setToggleChecked] = useState(false);

	const subSteps = buildSubSteps({
		toggleChecked,
		onToggle: setToggleChecked,
	});
	const incompleteSteps = buildSubSteps({ toggleChecked: false });

	return (
		<SetupAssistant
			onStepToggleIsOpen={(event, { index, isOpen }) =>
				setOpenStep(isOpen ? index : null)
			}
		>
			<SetupAssistantStep
				heading="Add Users to Your Org"
				description={description}
				estimatedTime="4 mins"
				progress={100}
				isExpandable
				isOpen={openStep === 0}
				content={
					<ProgressIndicator
						id="setup-assistant-step-1-progress"
						variant="setup-assistant"
						orientation="vertical"
						steps={buildSubSteps({
							toggleChecked: true,
							status: 'completed',
						})}
						selectedStep="none"
					/>
				}
			/>
			<SetupAssistantStep
				heading="Create Profiles for Your Users"
				description={description}
				estimatedTime="10 mins"
				progress={33}
				stepNumber={2}
				isExpandable
				isOpen={openStep === 1}
				content={
					<Fragment>
						<ProgressIndicator
							id="setup-assistant-step-2-progress"
							variant="setup-assistant"
							orientation="vertical"
							steps={subSteps}
							selectedStep={subSteps[0]}
						/>
						<ScopedNotification theme="light">
							<p>
								It looks as if duplicates exist for this lead.{' '}
								<a href="#view-duplicates">View Duplicates.</a>
							</p>
						</ScopedNotification>
					</Fragment>
				}
			/>
			<SetupAssistantStep
				heading="Learn How to Control Visibility"
				description={description}
				estimatedTime="15 mins"
				progress={0}
				isExpandable
				isOpen={openStep === 2}
				content={
					<ProgressIndicator
						id="setup-assistant-step-3-progress"
						variant="setup-assistant"
						orientation="vertical"
						steps={incompleteSteps}
						selectedStep={incompleteSteps[0]}
					/>
				}
			/>
		</SetupAssistant>
	);
}
