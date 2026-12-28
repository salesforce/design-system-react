import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import IconSettings from '../../icon-settings';
import ProgressIndicator from '../';
import type { ProgressIndicatorStep, ProgressIndicatorStepStatus } from '../';
import { recipeParameters } from '../../../.storybook/recipe';
import InteractiveExample from '../__examples__/interactive';
import interactiveSource from '../__examples__/interactive?raw';
import InteractivePathExample from '../__examples__/interactive-path';
import interactivePathSource from '../__examples__/interactive-path?raw';
import DefaultExample from '../__examples__/default';
import defaultSource from '../__examples__/default?raw';
import VerticalExample from '../__examples__/vertical';
import verticalSource from '../__examples__/vertical?raw';
import PathExample from '../__examples__/path';
import pathSource from '../__examples__/path?raw';

const steps: ProgressIndicatorStep[] = [
	{ id: 0, label: 'Step 1: Introduction' },
	{ id: 1, label: 'Step 2: Configuration' },
	{ id: 2, label: 'Step 3: Review' },
	{ id: 3, label: 'Step 4: Confirmation' },
	{ id: 4, label: 'Step 5: Complete' },
];

const stages: ProgressIndicatorStep[] = [
	{ id: 0, label: 'Contacted' },
	{ id: 1, label: 'Open' },
	{ id: 2, label: 'Unqualified' },
	{ id: 3, label: 'Nurturing' },
	{ id: 4, label: 'Closed' },
];

// Returns copies of `list` with `statuses[index]` as each step's `status`
const withStatus = (
	list: ProgressIndicatorStep[],
	statuses: (ProgressIndicatorStepStatus | undefined)[]
): ProgressIndicatorStep[] =>
	list.map((step, index) => ({ ...step, status: statuses[index] }));

const iconSettingsDecorator: Decorator = (Story) => (
	<div className="slds-p-around_medium">
		<IconSettings iconPath="/assets/icons">
			<Story />
		</IconSettings>
	</div>
);

const shadeDecorator: Decorator = (Story) => (
	<div className="slds-theme_shade slds-p-around_medium">
		<Story />
	</div>
);

const meta = {
	title: 'Components/ProgressIndicator',
	tags: ['controls'],
	component: ProgressIndicator,
	decorators: [iconSettingsDecorator],
	args: {
		steps: withStatus(steps, ['completed', 'completed']),
		selectedStep: 2,
	},
	argTypes: {
		orientation: {
			control: { type: 'select' },
			options: ['horizontal', 'vertical'],
		},
		type: {
			control: { type: 'select' },
			options: ['base', 'path'],
		},
		variant: {
			control: { type: 'select' },
			options: ['base', 'shade', 'modal', 'setup-assistant'],
		},
		onStepClick: { control: false },
	},
} satisfies Meta<typeof ProgressIndicator>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default progress indicator
export const Default: Story = {};

// Interactive example
export const Interactive: Story = {
	render: () => <InteractiveExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(interactiveSource),
};

// Vertical orientation
export const Vertical: Story = {
	args: { orientation: 'vertical' },
};

// With error step
export const WithError: Story = {
	args: { steps: withStatus(steps, ['completed', 'completed', 'error']) },
};

// With disabled steps
export const WithDisabledSteps: Story = {
	args: {
		steps: withStatus(steps, [
			'completed',
			undefined,
			undefined,
			'disabled',
			'disabled',
		]),
		selectedStep: 1,
	},
};

// Shade variant
export const ShadeVariant: Story = {
	args: { variant: 'shade' },
	decorators: [shadeDecorator],
};

// Modal variant
export const ModalVariant: Story = {
	args: { variant: 'modal' },
};

// Setup assistant variant (automatically vertical)
export const SetupAssistantVariant: Story = {
	args: { variant: 'setup-assistant' },
};

// All steps complete
export const AllComplete: Story = {
	args: {
		steps: withStatus(steps, Array(5).fill('completed')),
		selectedStep: 4,
	},
};

// Path type
export const Path: Story = {
	args: {
		type: 'path',
		steps: withStatus(stages, ['completed', 'completed']),
	},
};

// Interactive path: click a stage, or Tab to the path and use the arrow keys
export const InteractivePath: Story = {
	render: () => <InteractivePathExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(interactivePathSource),
};

// ============================================
// Site examples
// ============================================

export const DefaultLLM: Story = {
	name: 'Default (LLM)',
	render: () => <DefaultExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(defaultSource),
};

export const VerticalLLM: Story = {
	name: 'Vertical (LLM)',
	render: () => <VerticalExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(verticalSource),
};

export const PathLLM: Story = {
	name: 'Path (LLM)',
	render: () => <PathExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(pathSource),
};
