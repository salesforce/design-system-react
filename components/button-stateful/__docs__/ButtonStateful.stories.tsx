import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { fn } from 'storybook/test';
import IconSettings from '../../icon-settings';
import ButtonStateful from '../index';
import { recipeParameters } from '../../../.storybook/recipe';
import ControlledExample from '../__examples__/controlled';
import controlledSource from '../__examples__/controlled?raw';
import IconExample from '../__examples__/icon';
import iconSource from '../__examples__/icon?raw';
import IconTextExample from '../__examples__/icon-text';
import iconTextSource from '../__examples__/icon-text?raw';

// Decorators are typed constants: an inline one makes `satisfies Meta` infer
// `never` for union props.
const iconSettingsDecorator: Decorator = (Story) => (
	<div className="slds-p-around_medium">
		<IconSettings iconPath="/assets/icons">
			<Story />
		</IconSettings>
	</div>
);

const followStates = {
	stateOne: { iconName: 'add', label: 'Follow' },
	stateTwo: { iconName: 'check', label: 'Following' },
	stateThree: { iconName: 'close', label: 'Unfollow' },
};

const meta = {
	title: 'Components/ButtonStateful',
	// The sidebar shows a Controls icon; recipe stories swap it for a code icon.
	tags: ['controls'],
	component: ButtonStateful,
	args: { isActive: false, onClick: fn() },
	argTypes: {
		onClick: { control: false },
		variant: {
			control: { type: 'select' },
			options: [
				'base',
				'neutral',
				'brand',
				'destructive',
				'success',
				'text',
				'icon',
				'icon-filled',
			],
		},
	},
	// ButtonStateful is controlled: a click updates the story's `isActive` arg.
	render: function Render(args) {
		const [, updateArgs] = useArgs();
		return (
			<ButtonStateful
				{...args}
				onClick={(event, data) => {
					updateArgs({ isActive: data.isActive });
					args.onClick?.(event, data);
				}}
			/>
		);
	},
	decorators: [iconSettingsDecorator],
} satisfies Meta<typeof ButtonStateful>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default stateful button
export const Default: Story = {
	args: followStates,
};

// Controlled example
export const Controlled: Story = {
	render: () => <ControlledExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(controlledSource),
};

// Success variant
export const SuccessVariant: Story = {
	args: { variant: 'success', ...followStates },
};

// Text variant
export const TextVariant: Story = {
	args: { variant: 'text', ...followStates },
};

// Icon variant
export const IconVariant: Story = {
	args: {
		variant: 'icon',
		iconName: 'like',
		assistiveText: { icon: 'Like' },
	},
};

// Icon filled variant
export const IconFilledVariant: Story = {
	args: {
		variant: 'icon-filled',
		iconName: 'like',
		assistiveText: { icon: 'Like' },
	},
};

// Custom states
export const CustomStates: Story = {
	args: {
		stateOne: { iconName: 'like', label: 'Like' },
		stateTwo: { iconName: 'check', label: 'Liked' },
		stateThree: { iconName: 'close', label: 'Unlike' },
	},
};

// Disabled
export const Disabled: Story = {
	args: { disabled: true, ...followStates },
};

// ============================================
// Doc Site Examples
// ============================================

export const DocSiteIconOnly: Story = {
	render: () => <IconExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(iconSource),
};

export const DocSiteIconAndText: Story = {
	render: () => <IconTextExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(iconTextSource),
};
