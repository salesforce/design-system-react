import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import Badge from '../index';
import Icon from '../../icon';
import IconSettings from '../../icon-settings';
import { recipeParameters } from '../../../.storybook/recipe';
import AllColorVariantsExample from '../__examples__/all-color-variants';
import allColorVariantsSource from '../__examples__/all-color-variants?raw';
import DefaultExample from '../__examples__/default';
import defaultSource from '../__examples__/default?raw';
import WithIconExample from '../__examples__/with-icon';
import withIconSource from '../__examples__/with-icon?raw';
import ColorVariantsExample from '../__examples__/color-variants';
import colorVariantsSource from '../__examples__/color-variants?raw';

// Decorators are typed constants: an inline one makes `satisfies Meta` infer
// `never` for union props.
const iconSettingsDecorator: Decorator = (Story) => (
	<div className="slds-p-around_medium">
		<IconSettings iconPath="/assets/icons">
			<Story />
		</IconSettings>
	</div>
);

const meta = {
	title: 'Components/Badge',
	// The sidebar shows a Controls icon; recipe stories swap it for a code icon.
	tags: ['controls'],
	component: Badge,
	decorators: [iconSettingsDecorator],
	argTypes: {
		color: {
			control: 'select',
			options: [
				'default',
				'inverse',
				'light',
				'info',
				'success',
				'warning',
				'error',
			],
		},
		iconAlignment: {
			control: 'radio',
			options: ['left', 'right'],
		},
		icon: { control: false },
	},
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default badge
 */
export const Default: Story = {
	args: {
		content: 'Badge Label',
	},
};

/**
 * Badge with icon on the left
 */
export const WithIconLeft: Story = {
	args: {
		content: 'Badge Label',
		iconAlignment: 'left',
		icon: (
			<Icon
				category="utility"
				name="moneybag"
				size="xx-small"
				colorVariant="light"
			/>
		),
	},
};

/**
 * Badge with icon on the right
 */
export const WithIconRight: Story = {
	args: {
		content: 'Badge Label',
		iconAlignment: 'right',
		icon: (
			<Icon
				category="utility"
				name="moneybag"
				size="xx-small"
				colorVariant="light"
			/>
		),
	},
};

/**
 * Inverse badge (for dark backgrounds)
 */
export const InverseBadge: Story = {
	args: {
		content: 'Inverse Badge',
		color: 'inverse',
	},
};

/**
 * Light badge
 */
export const LightBadge: Story = {
	args: {
		content: 'Light Badge',
		color: 'light',
	},
};

/**
 * Info badge
 */
export const InfoBadge: Story = {
	args: {
		content: 'Info',
		color: 'info',
	},
};

/**
 * Success badge
 */
export const SuccessBadge: Story = {
	args: {
		content: 'Success',
		color: 'success',
	},
};

/**
 * Warning badge
 */
export const WarningBadge: Story = {
	args: {
		content: 'Warning',
		color: 'warning',
	},
};

/**
 * Error badge
 */
export const ErrorBadge: Story = {
	args: {
		content: 'Error',
		color: 'error',
	},
};

/**
 * All color variants displayed together
 */
export const AllColorVariants: Story = {
	render: () => <AllColorVariantsExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(allColorVariantsSource),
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

export const WithIcon: Story = {
	render: () => <WithIconExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(withIconSource),
};

export const ColorVariants: Story = {
	render: () => <ColorVariantsExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(colorVariantsSource),
};
