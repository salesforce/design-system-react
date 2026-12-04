import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import IconSettings from '../../icon-settings';
import SplitView from '../';
import Card from '../../card';
import { recipeParameters } from '../../../.storybook/recipe';
import ControlledExample from '../__examples__/controlled';
import controlledSource from '../__examples__/controlled?raw';
import BaseExample from '../__examples__/base';
import baseSource from '../__examples__/base?raw';
import BaseMultipleExample from '../__examples__/base-multiple';
import baseMultipleSource from '../__examples__/base-multiple?raw';
import ExternalStateExample from '../__examples__/external-state';
import externalStateSource from '../__examples__/external-state?raw';
import CustomItemsListExample from '../__examples__/custom-items-list';
import customItemsListSource from '../__examples__/custom-items-list?raw';

const sampleMasterContent = (
	<div className="slds-p-around_medium">
		<h2 className="slds-text-heading_small slds-m-bottom_small">
			Master Panel
		</h2>
		<ul className="slds-list_dotted">
			<li className="slds-m-bottom_x-small">Item 1</li>
			<li className="slds-m-bottom_x-small">Item 2</li>
			<li className="slds-m-bottom_x-small">Item 3</li>
			<li className="slds-m-bottom_x-small">Item 4</li>
			<li className="slds-m-bottom_x-small">Item 5</li>
		</ul>
	</div>
);

const sampleDetailContent = (
	<div className="slds-p-around_medium">
		<h2 className="slds-text-heading_medium slds-m-bottom_medium">
			Detail Panel
		</h2>
		<p className="slds-m-bottom_medium">
			This is the detail panel. Click the toggle button to show or hide the
			master panel.
		</p>
		<Card heading="Sample Card" bodyClassName="slds-p-around_medium">
			<p>Card content goes here.</p>
		</Card>
	</div>
);

const iconSettingsDecorator: Decorator = (Story) => (
	<div
		className="slds-p-around_medium"
		style={{ height: '400px', border: '1px solid #d8dde6' }}
	>
		<IconSettings iconPath="/assets/icons">
			<Story />
		</IconSettings>
	</div>
);

const meta = {
	title: 'Components/SplitView',
	tags: ['controls'],
	component: SplitView,
	decorators: [iconSettingsDecorator],
	args: {
		master: sampleMasterContent,
		detail: sampleDetailContent,
		events: { onToggle: fn() },
	},
	argTypes: {
		master: { control: false },
		detail: { control: false },
		events: { control: false },
	},
} satisfies Meta<typeof SplitView>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default split view
export const Default: Story = {};

// Initially closed
export const InitiallyClosed: Story = {
	args: { defaultIsOpen: false },
};

// Controlled component
export const Controlled: Story = {
	render: () => <ControlledExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(controlledSource),
};

// Custom width
export const CustomWidth: Story = {
	args: { masterWidth: '30rem' },
};

// With event handlers: the Actions panel logs each toggle
export const WithEventHandlers: Story = {};

// ============================================
// Doc Site Examples
// ============================================

export const DocSiteBase: Story = {
	render: () => <BaseExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(baseSource),
};

export const DocSiteMultiple: Story = {
	render: () => <BaseMultipleExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(baseMultipleSource),
};

export const DocSiteExternalState: Story = {
	render: () => <ExternalStateExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(externalStateSource),
};

export const DocSiteCustomItemsList: Story = {
	render: () => <CustomItemsListExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(customItemsListSource),
};
