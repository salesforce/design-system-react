import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import IconSettings from '../../icon-settings';
import BuilderHeader from '../';
import { recipeParameters } from '../../../.storybook/recipe';
import AfterSuccessfulSaveExample from '../__examples__/after-successful-save';
import afterSuccessfulSaveSource from '../__examples__/after-successful-save?raw';
import BaseExample from '../__examples__/base';
import baseSource from '../__examples__/base?raw';
import BaseWithToolbarExample from '../__examples__/base-with-toolbar';
import baseWithToolbarSource from '../__examples__/base-with-toolbar?raw';
import BaseWithUtilitiesExample from '../__examples__/base-with-utilities';
import baseWithUtilitiesSource from '../__examples__/base-with-utilities?raw';
import FailedSaveExample from '../__examples__/failed-save';
import failedSaveSource from '../__examples__/failed-save?raw';
import SuccessfulSaveExample from '../__examples__/successful-save';
import successfulSaveSource from '../__examples__/successful-save?raw';
import WithFailedSaveExample from '../__examples__/with-failed-save';
import withFailedSaveSource from '../__examples__/with-failed-save?raw';
import WithUtilitiesExample from '../__examples__/with-utilities';
import withUtilitiesSource from '../__examples__/with-utilities?raw';

const iconSettingsDecorator: Decorator = (Story) => (
	<div className="slds-p-around_medium">
		<IconSettings iconPath="/assets/icons">
			<Story />
		</IconSettings>
	</div>
);

const meta = {
	title: 'Components/BuilderHeader',
	tags: ['controls'],
	component: BuilderHeader,
	decorators: [iconSettingsDecorator],
	args: {
		events: { onClickBack: fn(), onClickHelp: fn() },
	},
	argTypes: {
		events: { control: false },
	},
} satisfies Meta<typeof BuilderHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Default builder header */
export const Default: Story = {};

/** Custom labels */
export const CustomLabels: Story = {
	args: {
		labels: {
			title: 'My App Builder',
			pageType: 'Home Page',
			back: 'Go Back',
			help: 'Get Help',
		},
	},
};

/** Custom icon */
export const CustomIcon: Story = {
	args: {
		iconCategory: 'standard',
		iconName: 'account',
		labels: {
			title: 'Account Builder',
			pageType: 'Account Details',
		},
	},
};

/** Full builder header with a toolbar: nav + canvas/edit button groups + Run/Save As/Save. */
export const WithToolbar: Story = {
	render: () => <BaseWithToolbarExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(baseWithToolbarSource),
};

/** Utilities region: a secondary nav (back link + help dropdown) on the right side. */
export const WithUtilities: Story = {
	render: () => <WithUtilitiesExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(withUtilitiesSource),
};

/** Save success: a green check + "Saved" status text in the toolbar actions. */
export const SuccessfulSave: Story = {
	render: () => <SuccessfulSaveExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(successfulSaveSource),
};

/** After a save settles: relative "Saved 5 mins ago" status text with a tooltip. */
export const AfterSuccessfulSave: Story = {
	render: () => <AfterSuccessfulSaveExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(afterSuccessfulSaveSource),
};

/** Save failure: status text plus an error button in the toolbar. */
export const FailedSave: Story = {
	render: () => <WithFailedSaveExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(withFailedSaveSource),
};

// ============================================
// Site examples
// ============================================

export const Base: Story = {
	render: () => <BaseExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(baseSource),
};

export const BaseWithUtilities: Story = {
	render: () => <BaseWithUtilitiesExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(baseWithUtilitiesSource),
};

export const FailedSaveLLM: Story = {
	name: 'Failed Save (LLM)',
	render: () => <FailedSaveExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(failedSaveSource),
};
