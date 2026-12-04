import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import IconSettings from '../../icon-settings';
import Icon from '../../icon';
import Avatar from '../../avatar';
import Pill from '../index';
import { recipeParameters } from '../../../.storybook/recipe';
import BaseExample from '../__examples__/base';
import baseSource from '../__examples__/base?raw';
import IconExample from '../__examples__/icon';
import iconSource from '../__examples__/icon?raw';
import MultiplePillsExample from '../__examples__/multiple-pills';
import multiplePillsSource from '../__examples__/multiple-pills?raw';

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
	title: 'Components/Pill',
	// The sidebar shows a Controls icon; recipe stories swap it for a code icon.
	tags: ['controls'],
	component: Pill,
	args: { onRemove: fn() },
	decorators: [iconSettingsDecorator],
	argTypes: {
		onRemove: { control: false },
		avatar: { control: false },
		icon: { control: false },
		variant: {
			control: { type: 'select' },
			options: ['link', 'option'],
		},
		bare: {
			control: 'boolean',
		},
		hasError: {
			control: 'boolean',
		},
	},
} satisfies Meta<typeof Pill>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default linked pill
export const LinkedPill: Story = {
	args: {
		labels: {
			label: 'Linked Pill',
			removeTitle: 'Remove',
		},
		href: 'https://salesforce.com',
		variant: 'link',
	},
};

// Unlinked pill
export const UnlinkedPill: Story = {
	args: {
		labels: {
			label: 'Unlinked Pill',
			removeTitle: 'Remove',
		},
		variant: 'option',
	},
};

// Pill with icon
export const WithIcon: Story = {
	args: {
		labels: { label: 'Pill with Icon', removeTitle: 'Remove' },
		icon: (
			<Icon
				assistiveText={{ label: 'Account' }}
				category="standard"
				name="account"
			/>
		),
	},
};

// Pill with avatar
export const WithAvatar: Story = {
	args: {
		labels: { label: 'Pill with Avatar', removeTitle: 'Remove' },
		avatar: (
			<Avatar
				imgSrc="https://lightningdesignsystem.com/assets/images/avatar2.jpg"
				variant="user"
				size="x-small"
			/>
		),
	},
};

// Bare variant
export const BarePill: Story = {
	args: {
		labels: {
			label: 'Bare Pill',
			removeTitle: 'Remove',
		},
		bare: true,
		variant: 'option',
	},
};

// Error state
export const ErrorPill: Story = {
	args: {
		labels: {
			label: 'Error Pill',
			removeTitle: 'Remove',
		},
		hasError: true,
		variant: 'option',
	},
};

// Truncated pill (long text)
export const TruncatedPill: Story = {
	args: {
		labels: {
			label: 'This is a very long pill label that should be truncated',
			removeTitle: 'Remove',
		},
	},
	render: (args) => (
		<div style={{ width: '200px' }}>
			<Pill {...args} />
		</div>
	),
};

// Multiple pills
export const MultiplePills: Story = {
	render: () => <MultiplePillsExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(multiplePillsSource),
};

// ============================================
// Doc Site Examples
// ============================================

export const DocSiteBase: Story = {
	render: () => <BaseExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(baseSource),
};

export const DocSiteWithIcons: Story = {
	render: () => <IconExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(iconSource),
};
