import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import IconSettings from '../../icon-settings';
import Breadcrumb from '../index';
import { recipeParameters } from '../../../.storybook/recipe';
import BaseExample from '../__examples__/base';
import baseSource from '../__examples__/base?raw';
import OneItemExample from '../__examples__/one-item';
import oneItemSource from '../__examples__/one-item?raw';
import BaseWithOverflowMenuExample from '../__examples__/base-with-overflow-menu';
import baseWithOverflowMenuSource from '../__examples__/base-with-overflow-menu?raw';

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
	title: 'Components/Breadcrumb',
	// The sidebar shows a Controls icon; recipe stories swap it for a code icon.
	tags: ['controls'],
	component: Breadcrumb,
	decorators: [iconSettingsDecorator],
	args: { trail: [] },
	argTypes: { trail: { control: false } },
} satisfies Meta<typeof Breadcrumb>;

export default meta;
type Story = StoryObj<typeof meta>;

// Two items
export const TwoItems: Story = {
	args: {
		trail: [
			<a href="#parent-entity" key="parent">
				Parent Entity
			</a>,
			<a href="#child-entity" key="child">
				Child Entity
			</a>,
		],
	},
};

// Single item
export const OneItem: Story = {
	args: {
		trail: [
			<a href="#parent-entity" key="single">
				Parent Entity
			</a>,
		],
	},
};

// Multiple items
export const MultipleItems: Story = {
	args: {
		trail: [
			<a href="#home" key="home">
				Home
			</a>,
			<a href="#accounts" key="accounts">
				Accounts
			</a>,
			<a href="#acme-corp" key="acme">
				Acme Corp
			</a>,
			<a href="#contacts" key="contacts">
				Contacts
			</a>,
		],
	},
};

// With custom assistive text
export const CustomAssistiveText: Story = {
	args: {
		assistiveText: { label: 'You are here:' },
		trail: [
			<a href="#parent-entity" key="parent">
				Parent Entity
			</a>,
			<a href="#child-entity" key="child">
				Child Entity
			</a>,
		],
	},
};

// With custom styles
export const CustomStyles: Story = {
	args: {
		styleContainer: {
			backgroundColor: '#f3f3f3',
			padding: '10px',
			borderRadius: '4px',
		},
		trail: [
			<a href="#home" key="home">
				Home
			</a>,
			<a href="#library" key="library">
				Library
			</a>,
			<a href="#data" key="data">
				Data
			</a>,
		],
	},
};

// ============================================
// Site examples
// ============================================

export const Base: Story = {
	render: () => <BaseExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(baseSource),
};

export const OneItemLLM: Story = {
	name: 'One Item (LLM)',
	render: () => <OneItemExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(oneItemSource),
};

export const WithOverflowMenu: Story = {
	render: () => <BaseWithOverflowMenuExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(baseWithOverflowMenuSource),
};
