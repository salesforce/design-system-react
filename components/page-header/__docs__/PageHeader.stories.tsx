import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import IconSettings from '../../icon-settings';
import PageHeader from '../';
import Icon from '../../icon';
import { recipeParameters } from '../../../.storybook/recipe';
import ObjectHomeActionsExample from '../__examples__/object-home-actions';
import objectHomeActionsSource from '../__examples__/object-home-actions?raw';
import RecordHomeDetailsExample from '../__examples__/record-home-details';
import recordHomeDetailsSource from '../__examples__/record-home-details?raw';
import RelatedListTrailExample from '../__examples__/related-list-trail';
import relatedListTrailSource from '../__examples__/related-list-trail?raw';
import ObjectHomeExample from '../__examples__/object-home';
import objectHomeSource from '../__examples__/object-home?raw';
import RecordHomeExample from '../__examples__/record-home';
import recordHomeSource from '../__examples__/record-home?raw';
import RelatedListExample from '../__examples__/related-list';
import relatedListSource from '../__examples__/related-list?raw';
import SetupExample from '../__examples__/setup';
import setupSource from '../__examples__/setup?raw';

const iconSettingsDecorator: Decorator = (Story) => (
	<div className="slds-p-around_medium">
		<IconSettings iconPath="/assets/icons">
			<Story />
		</IconSettings>
	</div>
);

const meta = {
	title: 'Components/PageHeader',
	tags: ['controls'],
	component: PageHeader,
	decorators: [iconSettingsDecorator],
	argTypes: {
		variant: {
			control: { type: 'select' },
			options: ['base', 'object-home', 'record-home', 'related-list'],
		},
	},
} satisfies Meta<typeof PageHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

// Base variant
export const Base: Story = {
	args: {
		icon: <Icon category="standard" name="opportunity" size="large" />,
		title: 'Rohde Corp - 80,000 Widgets',
		info: 'Mark Jaeckal • Unlimited Customer • 11/13/15',
	},
};

// Object home variant
export const ObjectHome: Story = {
	render: () => <ObjectHomeActionsExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(objectHomeActionsSource),
};

// Record home variant
export const RecordHome: Story = {
	render: () => <RecordHomeDetailsExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(recordHomeDetailsSource),
};

// Related list variant
export const RelatedList: Story = {
	render: () => <RelatedListTrailExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(relatedListTrailSource),
};

// Joined with SimpleDataTable
export const Joined: Story = {
	args: {
		variant: 'object-home',
		joined: true,
		icon: <Icon category="standard" name="account" size="large" />,
		title: 'Accounts',
		info: '12 items',
	},
};

// ============================================
// Site examples
// ============================================

export const RecordHomeLLM: Story = {
	name: 'Record Home (LLM)',
	render: () => <RecordHomeExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(recordHomeSource),
};

export const ObjectHomeLLM: Story = {
	name: 'Object Home (LLM)',
	render: () => <ObjectHomeExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(objectHomeSource),
};

export const RelatedListLLM: Story = {
	name: 'Related List (LLM)',
	render: () => <RelatedListExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(relatedListSource),
};

export const Setup: Story = {
	render: () => <SetupExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(setupSource),
};
