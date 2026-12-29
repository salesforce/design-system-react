import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import IconSettings from '../../icon-settings';
import SetupAssistant from '../';
import SetupAssistantStep from '../step';
import ProgressBar from '../../progress-bar';
import { recipeParameters } from '../../../.storybook/recipe';
import ExpandableStepsExample from '../__examples__/expandable-steps';
import expandableStepsSource from '../__examples__/expandable-steps?raw';
import BaseExample from '../__examples__/base';
import baseSource from '../__examples__/base?raw';
import StepProgressExample from '../__examples__/step-progress';
import stepProgressSource from '../__examples__/step-progress?raw';
import HubExpandableStepsExample from '../__examples__/hub-expandable-steps';
import hubExpandableStepsSource from '../__examples__/hub-expandable-steps?raw';
import CardExample from '../__examples__/card';
import cardSource from '../__examples__/card?raw';

const iconSettingsDecorator: Decorator = (Story) => (
	<div className="slds-p-around_medium">
		<IconSettings iconPath="/assets/icons">
			<Story />
		</IconSettings>
	</div>
);

const meta = {
	title: 'Components/SetupAssistant',
	tags: ['controls'],
	component: SetupAssistant,
	decorators: [iconSettingsDecorator],
	args: { onStepToggleIsOpen: fn() },
	argTypes: {
		children: { control: false },
		progressBar: { control: false },
		onStepToggleIsOpen: { control: false },
	},
} satisfies Meta<typeof SetupAssistant>;

export default meta;
type Story = StoryObj<typeof meta>;

const steps = [
	<SetupAssistantStep
		key="users"
		heading="Add Users"
		description="Add users to your organization"
		progress={100}
	/>,
	<SetupAssistantStep
		key="settings"
		heading="Configure Settings"
		description="Set up your organization settings"
		progress={100}
	/>,
	<SetupAssistantStep
		key="data"
		heading="Import Data"
		description="Import your existing data"
		progress={0}
	/>,
	<SetupAssistantStep
		key="integrations"
		heading="Setup Integrations"
		description="Connect with other services"
		progress={0}
	/>,
];

// Default setup assistant
export const Default: Story = {
	args: { children: steps },
};

// With card styling
export const WithCard: Story = {
	args: {
		isCard: true,
		progressBar: (
			<div>
				<p className="slds-m-bottom_small">
					<strong>2 of 4 steps completed</strong>
				</p>
				<ProgressBar value={50} />
			</div>
		),
		children: steps,
	},
};

// Expandable steps with sub-step actions
export const ExpandableSteps: Story = {
	render: () => <ExpandableStepsExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(expandableStepsSource),
};

// ============================================
// Site examples
// ============================================

export const Base: Story = {
	render: () => <BaseExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(baseSource),
};

export const StepProgress: Story = {
	render: () => <StepProgressExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(stepProgressSource),
};

export const ExpandableStepsLLM: Story = {
	name: 'Expandable Steps (LLM)',
	render: () => <HubExpandableStepsExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(hubExpandableStepsSource),
};

export const WithCardLLM: Story = {
	name: 'With Card (LLM)',
	render: () => <CardExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(cardSource),
};
