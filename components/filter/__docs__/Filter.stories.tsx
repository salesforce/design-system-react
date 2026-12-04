import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import IconSettings from '../../icon-settings';
import Filter from '../index';
import { recipeParameters } from '../../../.storybook/recipe';
import DefaultExample from '../__examples__/default';
import defaultSource from '../__examples__/default?raw';
import NewExample from '../__examples__/new';
import newSource from '../__examples__/new?raw';
import LockedExample from '../__examples__/locked';
import lockedSource from '../__examples__/locked?raw';
import PermanentExample from '../__examples__/permanent';
import permanentSource from '../__examples__/permanent?raw';
import ErrorExample from '../__examples__/error';
import errorSource from '../__examples__/error?raw';
import AssistiveTextExample from '../__examples__/assistive-text';
import assistiveTextSource from '../__examples__/assistive-text?raw';

// Decorators are typed constants: an inline one makes `satisfies Meta` infer
// `never` for union props.
const iconSettingsDecorator: Decorator = (Story) => (
	<div className="slds-p-around_medium">
		<IconSettings iconPath="/assets/icons">
			<Story />
		</IconSettings>
	</div>
);

const leftDecorator: Decorator = (Story) => (
	<div className="slds-grid slds-m-around_xx-large">
		<div className="slds-col_bump-left" style={{ width: '420px' }}>
			<Story />
		</div>
	</div>
);

const rightDecorator: Decorator = (Story) => (
	<div className="slds-grid slds-m-around_xx-large">
		<div className="slds-col_bump-right" style={{ width: '420px' }}>
			<Story />
		</div>
	</div>
);

// Each Filter wraps a Combobox that keeps its own selection, so every story
// is a recipe.
const meta = {
	title: 'Components/Filter',
	// The sidebar shows a Controls icon; recipe stories swap it for a code icon.
	tags: ['controls'],
	component: Filter,
	decorators: [iconSettingsDecorator],
	parameters: {
		docs: {
			description: {
				component:
					'A Filter is a popover with custom trigger. It can be used by Panel Filtering. Menus within a Filter Popover will need to not have "portal mounts" and be inline.',
			},
		},
	},
} satisfies Meta<typeof Filter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
	name: 'Filter',
	render: () => <DefaultExample />,
	decorators: [leftDecorator],
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(defaultSource),
};

export const New: Story = {
	name: 'New Filter',
	render: () => <NewExample />,
	decorators: [leftDecorator],
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(newSource),
};

export const Locked: Story = {
	name: 'Locked Filter',
	render: () => <LockedExample />,
	decorators: [leftDecorator],
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(lockedSource),
};

export const Permanent: Story = {
	name: 'Permanent Filter',
	render: () => <PermanentExample />,
	decorators: [leftDecorator],
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(permanentSource),
};

export const AlignRight: Story = {
	name: 'Filter Align Right',
	render: () => <DefaultExample align="right" />,
	decorators: [rightDecorator],
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(defaultSource),
};

export const AssistiveText: Story = {
	name: 'Assistive Text Filter',
	render: () => <AssistiveTextExample />,
	decorators: [leftDecorator],
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(assistiveTextSource),
};

export const Error: Story = {
	name: 'Error Filter',
	render: () => <ErrorExample />,
	decorators: [leftDecorator],
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(errorSource),
};
