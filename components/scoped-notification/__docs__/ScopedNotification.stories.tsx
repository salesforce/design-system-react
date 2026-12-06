import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import IconSettings from '../../icon-settings';
import Icon from '../../icon';
import ScopedNotification from '../index';
import { recipeParameters } from '../../../.storybook/recipe';
import BaseExample from '../__examples__/base';
import baseSource from '../__examples__/base?raw';
import LightExample from '../__examples__/light';
import lightSource from '../__examples__/light?raw';
import DarkExample from '../__examples__/dark';
import darkSource from '../__examples__/dark?raw';
import CustomIconExample from '../__examples__/custom-icon';
import customIconSource from '../__examples__/custom-icon?raw';
import MultipleNotificationsExample from '../__examples__/multiple-notifications';
import multipleNotificationsSource from '../__examples__/multiple-notifications?raw';

// Decorators are typed constants: an inline one makes `satisfies Meta` infer
// `never` for union props.
const iconSettingsDecorator: Decorator = (Story) => (
	<div className="slds-p-around_medium" style={{ maxWidth: '600px' }}>
		<IconSettings iconPath="/assets/icons">
			<Story />
		</IconSettings>
	</div>
);

const duplicates = (
	<p>
		It looks as if duplicates exist for this lead.{' '}
		<a href="#view-duplicates">View Duplicates.</a>
	</p>
);

const meta = {
	title: 'Components/ScopedNotification',
	// The sidebar shows a Controls icon; recipe stories swap it for a code icon.
	tags: ['controls'],
	component: ScopedNotification,
	decorators: [iconSettingsDecorator],
	argTypes: {
		children: { control: false },
		icon: { control: false },
		theme: {
			control: { type: 'select' },
			options: [undefined, 'dark', 'light'],
		},
	},
} satisfies Meta<typeof ScopedNotification>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default notification
export const Default: Story = {
	args: { children: duplicates },
};

// Light theme
export const Light: Story = {
	args: { theme: 'light', children: duplicates },
};

// Dark theme
export const Dark: Story = {
	args: { theme: 'dark', children: duplicates },
};

// With custom icon
export const WithCustomIcon: Story = {
	args: {
		icon: (
			<Icon
				assistiveText={{ label: 'Warning' }}
				category="utility"
				name="warning"
				size="small"
			/>
		),
		children: <p>This is a warning notification with a custom icon.</p>,
	},
};

// With a different utility icon
export const WithIconName: Story = {
	args: {
		icon: (
			<Icon
				assistiveText={{ label: 'Info' }}
				category="utility"
				name="announcement"
				size="small"
			/>
		),
		children: <p>This notification uses a different icon name.</p>,
	},
};

// Multiple notifications
export const MultipleNotifications: Story = {
	render: () => <MultipleNotificationsExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(multipleNotificationsSource),
};

// ============================================
// Site examples
// ============================================

export const Base: Story = {
	render: () => <BaseExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(baseSource),
};

export const LightLLM: Story = {
	name: 'Light (LLM)',
	render: () => <LightExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(lightSource),
};

export const DarkLLM: Story = {
	name: 'Dark (LLM)',
	render: () => <DarkExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(darkSource),
};

export const WithCustomIconLLM: Story = {
	name: 'With Custom Icon (LLM)',
	render: () => <CustomIconExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(customIconSource),
};
