import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import IconSettings from '../../icon-settings';
import DynamicIcon from '../';
import { recipeParameters } from '../../../.storybook/recipe';
import StrengthLevelsExample from '../__examples__/strength-levels';
import strengthLevelsSource from '../__examples__/strength-levels?raw';
import TrendDirectionsExample from '../__examples__/trend-directions';
import trendDirectionsSource from '../__examples__/trend-directions?raw';
import EllieExample from '../__examples__/ellie';
import ellieSource from '../__examples__/ellie?raw';
import EqExample from '../__examples__/eq';
import eqSource from '../__examples__/eq?raw';
import ScoreExample from '../__examples__/score';
import scoreSource from '../__examples__/score?raw';
import StrengthExample from '../__examples__/strength';
import strengthSource from '../__examples__/strength?raw';
import TrendExample from '../__examples__/trend';
import trendSource from '../__examples__/trend?raw';
import TypingExample from '../__examples__/typing';
import typingSource from '../__examples__/typing?raw';
import WaffleExample from '../__examples__/waffle';
import waffleSource from '../__examples__/waffle?raw';

const iconSettingsDecorator: Decorator = (Story) => (
	<div className="slds-p-around_medium">
		<IconSettings iconPath="/assets/icons">
			<Story />
		</IconSettings>
	</div>
);

const meta = {
	title: 'Components/DynamicIcon',
	tags: ['controls'],
	component: DynamicIcon,
	decorators: [iconSettingsDecorator],
	args: { variant: 'eq' },
	argTypes: {
		variant: {
			control: { type: 'select' },
			options: [
				'ellie',
				'eq',
				'score',
				'strength',
				'trend',
				'typing',
				'waffle',
			],
		},
		isPaused: { control: 'boolean' },
		isStatic: { control: 'boolean' },
	},
} satisfies Meta<typeof DynamicIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Equalizer variant */
export const Equalizer: Story = {
	args: { variant: 'eq', title: 'Equalizer' },
};

/** Score variant, positive */
export const ScorePositive: Story = {
	args: {
		variant: 'score',
		title: 'Score: Positive',
		scorePolarity: 'positive',
	},
};

/** Score variant, negative */
export const ScoreNegative: Story = {
	args: {
		variant: 'score',
		title: 'Score: Negative',
		scorePolarity: 'negative',
	},
};

/** Strength variants */
export const Strength: Story = {
	render: () => <StrengthLevelsExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(strengthLevelsSource),
};

/** Trend variants */
export const Trend: Story = {
	render: () => <TrendDirectionsExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(trendDirectionsSource),
};

/** Typing indicator */
export const Typing: Story = {
	args: { variant: 'typing', title: 'User is typing' },
};

/** Waffle (App Launcher) */
export const Waffle: Story = {
	args: { variant: 'waffle', title: 'Open App Launcher' },
};

/** Ellie animation */
export const Ellie: Story = {
	args: { variant: 'ellie', title: 'Ellie Animation' },
};

/** Paused animation */
export const Paused: Story = {
	args: { variant: 'eq', title: 'Paused Equalizer', isPaused: true },
};

/** Static (no animation) */
export const Static: Story = {
	args: { variant: 'eq', title: 'Static Equalizer', isStatic: true },
};

// ============================================
// Site examples
// ============================================

export const EllieLLM: Story = {
	name: 'Ellie (LLM)',
	render: () => <EllieExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(ellieSource),
};

export const Eq: Story = {
	render: () => <EqExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(eqSource),
};

export const Score: Story = {
	render: () => <ScoreExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(scoreSource),
};

export const StrengthLLM: Story = {
	name: 'Strength (LLM)',
	render: () => <StrengthExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(strengthSource),
};

export const TrendLLM: Story = {
	name: 'Trend (LLM)',
	render: () => <TrendExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(trendSource),
};

export const TypingLLM: Story = {
	name: 'Typing (LLM)',
	render: () => <TypingExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(typingSource),
};

export const WaffleLLM: Story = {
	name: 'Waffle (LLM)',
	render: () => <WaffleExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(waffleSource),
};
