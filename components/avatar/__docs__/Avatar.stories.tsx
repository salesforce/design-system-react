import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import IconSettings from '../../icon-settings';
import Avatar from '../index';
import { recipeParameters } from '../../../.storybook/recipe';
import AllSizesExample from '../__examples__/all-sizes';
import allSizesSource from '../__examples__/all-sizes?raw';
import UserVsEntityExample from '../__examples__/user-vs-entity';
import userVsEntitySource from '../__examples__/user-vs-entity?raw';
import BaseExample from '../__examples__/base';
import baseSource from '../__examples__/base?raw';
import UserInitialsExample from '../__examples__/user-initials';
import userInitialsSource from '../__examples__/user-initials?raw';
import UserIconExample from '../__examples__/user-icon';
import userIconSiteSource from '../__examples__/user-icon?raw';
import EntityInitialsExample from '../__examples__/entity-initials';
import entityInitialsSource from '../__examples__/entity-initials?raw';
import EntityIconExample from '../__examples__/entity-icon';
import entityIconSiteSource from '../__examples__/entity-icon?raw';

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
	title: 'Components/Avatar',
	// The sidebar shows a Controls icon; recipe stories swap it for a code icon.
	tags: ['controls'],
	component: Avatar,
	decorators: [iconSettingsDecorator],
	argTypes: {
		size: {
			control: 'select',
			options: ['x-small', 'small', 'medium', 'large'],
		},
		variant: { control: 'radio', options: ['user', 'entity'] },
	},
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Base avatar with image */
export const BaseWithImage: Story = {
	args: {
		imgSrc: 'https://lightningdesignsystem.com/assets/images/avatar2.jpg',
		imgAlt: 'User profile',
		variant: 'user',
		size: 'medium',
	},
};

/** User avatar with initials from label */
export const UserInitials: Story = {
	args: { label: 'John Smith', variant: 'user', size: 'medium' },
};

/** User avatar with custom initials */
export const UserCustomInitials: Story = {
	args: { initials: 'AB', variant: 'user', size: 'medium' },
};

/** User avatar with inverse styling (dark text on light background) */
export const UserInitialsInverse: Story = {
	args: { label: 'Jane Doe', variant: 'user', size: 'medium', inverse: true },
};

/** User icon fallback (when no image or initials) */
export const UserIcon: Story = {
	args: { variant: 'user', size: 'medium' },
};

/** Entity avatar with initials */
export const EntityInitials: Story = {
	args: { label: 'Acme Corporation', variant: 'entity', size: 'medium' },
};

/** Entity icon fallback */
export const EntityIcon: Story = {
	args: { variant: 'entity', size: 'medium' },
};

/** All sizes comparison - User variant */
export const AllSizes: Story = {
	render: () => <AllSizesExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(allSizesSource),
};

/** User vs Entity comparison */
export const UserVsEntity: Story = {
	render: () => <UserVsEntityExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(userVsEntitySource),
};

// ============================================
// Site examples
// ============================================

export const Base: Story = {
	render: () => <BaseExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(baseSource),
};

export const UserInitialsLLM: Story = {
	name: 'User Initials (LLM)',
	render: () => <UserInitialsExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(userInitialsSource),
};

export const UserIconLLM: Story = {
	name: 'User Icon (LLM)',
	render: () => <UserIconExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(userIconSiteSource),
};

export const EntityInitialsLLM: Story = {
	name: 'Entity Initials (LLM)',
	render: () => <EntityInitialsExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(entityInitialsSource),
};

export const EntityIconLLM: Story = {
	name: 'Entity Icon (LLM)',
	render: () => <EntityIconExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(entityIconSiteSource),
};
