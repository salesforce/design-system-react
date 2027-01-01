import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import IconSettings from '../../icon-settings';
import WelcomeMat from '../';
import { recipeParameters } from '../../../.storybook/recipe';
import DefaultExample from '../__examples__/default';
import defaultSource from '../__examples__/default?raw';
import StepsCompleteExample from '../__examples__/steps-complete';
import stepsCompleteSource from '../__examples__/steps-complete?raw';
import InfoOnlyExample from '../__examples__/info-only';
import infoOnlySource from '../__examples__/info-only?raw';
import SplashExample from '../__examples__/splash';
import splashSource from '../__examples__/splash?raw';
import TrailheadExample from '../__examples__/trailhead';
import trailheadSource from '../__examples__/trailhead?raw';
import TrailheadCompleteExample from '../__examples__/trailhead-complete';
import trailheadCompleteSource from '../__examples__/trailhead-complete?raw';

const iconSettingsDecorator: Decorator = (Story) => (
	<div className="slds-p-around_medium">
		<IconSettings iconPath="/assets/icons">
			<Story />
		</IconSettings>
	</div>
);

const meta = {
	title: 'Components/WelcomeMat',
	tags: ['controls'],
	component: WelcomeMat,
	// Required by the props union; the recipes render their own WelcomeMat.
	args: { variant: 'splash' },
	decorators: [iconSettingsDecorator],
} satisfies Meta<typeof WelcomeMat>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default2: Story = {
	name: 'Default',
	render: () => <DefaultExample isOpen />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(defaultSource),
};

export const StepsComplete2: Story = {
	name: 'Steps Complete',
	render: () => <StepsCompleteExample isOpen />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(stepsCompleteSource),
};

export const InfoOnly2: Story = {
	name: 'Info Only',
	render: () => <InfoOnlyExample isOpen />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(infoOnlySource),
};

export const Splash2: Story = {
	name: 'Splash',
	render: () => <SplashExample isOpen />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(splashSource),
};

export const Trailhead: Story = {
	render: () => <TrailheadExample isOpen />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(trailheadSource),
};

export const TrailheadComplete: Story = {
	render: () => <TrailheadCompleteExample isOpen />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(trailheadCompleteSource),
};
