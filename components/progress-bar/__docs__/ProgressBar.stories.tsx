import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import IconSettings from '../../icon-settings';
import ProgressBar from '../../progress-bar';
import { recipeParameters } from '../../../.storybook/recipe';
import ColorExample from '../__examples__/color';
import colorSource from '../__examples__/color?raw';
import DefaultExample from '../__examples__/default';
import defaultSource from '../__examples__/default?raw';
import DescriptiveExample from '../__examples__/descriptive';
import descriptiveSource from '../__examples__/descriptive?raw';
import ProgressValuesExample from '../__examples__/progress-values';
import progressValuesSource from '../__examples__/progress-values?raw';
import RadiusExample from '../__examples__/radius';
import radiusSource from '../__examples__/radius?raw';
import ThicknessExample from '../__examples__/thickness';
import thicknessSource from '../__examples__/thickness?raw';
import ThicknessVariantsExample from '../__examples__/thickness-variants';
import thicknessVariantsSource from '../__examples__/thickness-variants?raw';
import VerticalExample from '../__examples__/vertical';
import verticalSource from '../__examples__/vertical?raw';

const iconSettingsDecorator: Decorator = (Story) => (
	<div className="slds-p-around_medium" style={{ width: '400px' }}>
		<IconSettings iconPath="/assets/icons">
			<Story />
		</IconSettings>
	</div>
);

const verticalDecorator: Decorator = (Story) => (
	<div style={{ height: '200px', width: '40px' }}>
		<Story />
	</div>
);

const meta = {
	title: 'Components/ProgressBar',
	tags: ['controls'],
	component: ProgressBar,
	args: { value: 50 },
	decorators: [iconSettingsDecorator],
	argTypes: {
		value: {
			control: { type: 'range', min: 0, max: 100 },
		},
	},
} satisfies Meta<typeof ProgressBar>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Default progress bar */
export const Default: Story = {
	args: { value: 50 },
};

/** Progress bar with label */
export const Descriptive: Story = {
	args: {
		value: 75,
		labels: { label: 'Progress', complete: 'Complete' },
	},
};

/** Success color variant */
export const SuccessColor: Story = {
	args: {
		value: 100,
		color: 'success',
		labels: { label: 'Upload Complete' },
	},
};

/** Circular radius */
export const CircularRadius: Story = {
	args: { value: 65, radius: 'circular' },
};

/** Thickness variants */
export const ThicknessVariants: Story = {
	render: () => <ThicknessVariantsExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(thicknessVariantsSource),
};

/** Vertical orientation */
export const Vertical: Story = {
	args: { value: 60, orientation: 'vertical' },
	decorators: [verticalDecorator],
};

/** Progress values comparison */
export const ProgressValues: Story = {
	render: () => <ProgressValuesExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(progressValuesSource),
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

export const DescriptiveLLM: Story = {
	name: 'Descriptive (LLM)',
	render: () => <DescriptiveExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(descriptiveSource),
};

export const Color: Story = {
	render: () => <ColorExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(colorSource),
};

export const Radius: Story = {
	render: () => <RadiusExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(radiusSource),
};

export const Thickness: Story = {
	render: () => <ThicknessExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(thicknessSource),
};

export const VerticalLLM: Story = {
	name: 'Vertical (LLM)',
	render: () => <VerticalExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(verticalSource),
};
