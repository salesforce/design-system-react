import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import IconSettings from '../../icon-settings';
import ProgressRing from '../';
import { recipeParameters } from '../../../.storybook/recipe';
import ActiveExample from '../__examples__/active';
import activeSource from '../__examples__/active?raw';
import AllThemesExample from '../__examples__/all-themes';
import allThemesSource from '../__examples__/all-themes?raw';
import BaseExample from '../__examples__/base';
import baseSource from '../__examples__/base?raw';
import CompleteExample from '../__examples__/complete';
import completeSource from '../__examples__/complete?raw';
import CustomIconExample from '../__examples__/customIcon';
import customIconSource from '../__examples__/customIcon?raw';
import ExpiredExample from '../__examples__/expired';
import expiredSource from '../__examples__/expired?raw';
import WarningExample from '../__examples__/warning';
import warningSource from '../__examples__/warning?raw';

const iconSettingsDecorator: Decorator = (Story) => (
	<div className="slds-p-around_medium">
		<IconSettings iconPath="/assets/icons">
			<Story />
		</IconSettings>
	</div>
);

const meta = {
	title: 'Components/ProgressRing',
	tags: ['controls'],
	component: ProgressRing,
	args: { value: 75 },
	decorators: [iconSettingsDecorator],
	argTypes: {
		value: { control: { type: 'range', min: 0, max: 100, step: 1 } },
	},
} satisfies Meta<typeof ProgressRing>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Default progress ring */
export const Default: Story = {
	args: { value: 75 },
};

/** Active theme */
export const Active: Story = {
	args: { value: 50, theme: 'active', hasIcon: true },
};

/** Warning theme */
export const Warning: Story = {
	args: { value: 80, theme: 'warning', hasIcon: true },
};

/** Expired theme */
export const Expired: Story = {
	args: { value: 100, theme: 'expired', hasIcon: true },
};

/** Complete theme */
export const Complete: Story = {
	args: { value: 100, theme: 'complete', hasIcon: true },
};

/** Fill direction */
export const FillDirection: Story = {
	args: { value: 60, flowDirection: 'fill', theme: 'active' },
};

/** Large size */
export const Large: Story = {
	args: { value: 75, size: 'large', theme: 'active', hasIcon: true },
};

/** All themes showcase */
export const AllThemes: Story = {
	render: () => <AllThemesExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(allThemesSource),
};

// ============================================
// Site examples
// ============================================

export const Base: Story = {
	render: () => <BaseExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(baseSource),
};

export const CompleteLLM: Story = {
	name: 'Complete (LLM)',
	render: () => <CompleteExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(completeSource),
};

export const WarningLLM: Story = {
	name: 'Warning (LLM)',
	render: () => <WarningExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(warningSource),
};

export const ExpiredLLM: Story = {
	name: 'Expired (LLM)',
	render: () => <ExpiredExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(expiredSource),
};

export const ActiveLLM: Story = {
	name: 'Active (LLM)',
	render: () => <ActiveExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(activeSource),
};

export const CustomIcon: Story = {
	render: () => <CustomIconExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(customIconSource),
};
