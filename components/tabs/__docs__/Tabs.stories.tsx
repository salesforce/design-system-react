import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { fn } from 'storybook/test';
import IconSettings from '../../icon-settings';
import Tabs from '../';
import TabsPanel from '../panel';
import { recipeParameters } from '../../../.storybook/recipe';
import DefaultExample from '../__examples__/default';
import defaultSource from '../__examples__/default?raw';
import ScopedExample from '../__examples__/scoped';
import scopedSource from '../__examples__/scoped?raw';

const iconSettingsDecorator: Decorator = (Story) => (
	<div className="slds-p-around_medium" style={{ maxWidth: '800px' }}>
		<IconSettings iconPath="/assets/icons">
			<Story />
		</IconSettings>
	</div>
);

const meta = {
	title: 'Components/Tabs',
	tags: ['controls'],
	component: Tabs,
	decorators: [iconSettingsDecorator],
	args: { onSelect: fn() },
	argTypes: {
		variant: {
			control: { type: 'select' },
			options: ['default', 'scoped', 'vertical'],
		},
		children: { control: false },
		onSelect: { control: false },
	},
	// Tabs is controlled: a selection updates the story's `value` arg.
	render: function Render(args) {
		const [, updateArgs] = useArgs();
		return (
			<Tabs
				{...args}
				onSelect={(event, data) => {
					updateArgs({ value: data.value });
					args.onSelect?.(event, data);
				}}
			/>
		);
	},
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;
// The meta does not set the required `children`, so a story typed from `meta`
// must have `args`. The recipes take no args, so they use this type.
type RecipeStory = StoryObj<typeof Tabs>;

// Default tabs
export const Default: Story = {
	args: {
		value: 'tab-1',
		children: [
			<TabsPanel key="tab-1" label="Tab 1" value="tab-1">
				<h2 className="slds-text-heading_small slds-m-bottom_small">
					Tab 1 Content
				</h2>
				<p>This is the content for Tab 1.</p>
			</TabsPanel>,
			<TabsPanel key="tab-2" label="Tab 2" value="tab-2">
				<h2 className="slds-text-heading_small slds-m-bottom_small">
					Tab 2 Content
				</h2>
				<p>This is the content for Tab 2.</p>
			</TabsPanel>,
			<TabsPanel key="tab-3" label="Tab 3" value="tab-3">
				<h2 className="slds-text-heading_small slds-m-bottom_small">
					Tab 3 Content
				</h2>
				<p>This is the content for Tab 3.</p>
			</TabsPanel>,
		],
	},
};

// Scoped variant
export const Scoped: Story = {
	args: {
		variant: 'scoped',
		value: 'tab-1',
		children: [
			<TabsPanel key="tab-1" label="Tab 1" value="tab-1">
				<h2 className="slds-text-heading_small slds-m-bottom_small">
					Tab 1 Content
				</h2>
				<p>Scoped tabs have a different visual style.</p>
			</TabsPanel>,
			<TabsPanel key="tab-2" label="Tab 2" value="tab-2">
				<h2 className="slds-text-heading_small slds-m-bottom_small">
					Tab 2 Content
				</h2>
				<p>This is the content for Tab 2.</p>
			</TabsPanel>,
			<TabsPanel key="tab-3" label="Tab 3" value="tab-3">
				<h2 className="slds-text-heading_small slds-m-bottom_small">
					Tab 3 Content
				</h2>
				<p>This is the content for Tab 3.</p>
			</TabsPanel>,
		],
	},
};

// Vertical variant
export const Vertical: Story = {
	args: {
		variant: 'vertical',
		value: 'tab-1',
		children: [
			<TabsPanel key="tab-1" label="Tab 1" value="tab-1">
				<h2 className="slds-text-heading_small slds-m-bottom_small">
					Tab 1 Content
				</h2>
				<p>Vertical tabs are displayed on the left side.</p>
			</TabsPanel>,
			<TabsPanel key="tab-2" label="Tab 2" value="tab-2">
				<h2 className="slds-text-heading_small slds-m-bottom_small">
					Tab 2 Content
				</h2>
				<p>This is the content for Tab 2.</p>
			</TabsPanel>,
			<TabsPanel key="tab-3" label="Tab 3" value="tab-3">
				<h2 className="slds-text-heading_small slds-m-bottom_small">
					Tab 3 Content
				</h2>
				<p>This is the content for Tab 3.</p>
			</TabsPanel>,
		],
	},
};

// With disabled tab
export const WithDisabledTab: Story = {
	args: {
		value: '0',
		children: [
			<TabsPanel key="0" label="Enabled">
				<p>This tab is enabled and can be selected.</p>
			</TabsPanel>,
			<TabsPanel key="1" label="Disabled" disabled>
				<p>This tab is disabled.</p>
			</TabsPanel>,
			<TabsPanel key="2" label="Also Enabled">
				<p>This tab is also enabled.</p>
			</TabsPanel>,
		],
	},
};

// Tab with an error: `hasError` adds an error icon after the label
export const WithErrorTab: Story = {
	args: {
		value: '0',
		children: [
			<TabsPanel key="0" label="Details">
				<p>This tab has no errors.</p>
			</TabsPanel>,
			<TabsPanel key="1" label="Billing" hasError>
				<p>This tab has an error.</p>
			</TabsPanel>,
			<TabsPanel key="2" label="Notes">
				<p>This tab has no errors.</p>
			</TabsPanel>,
		],
	},
};

// Initial value: the `value` arg decides which tab is selected
export const InitialValue: Story = {
	args: {
		value: 'second',
		children: [
			<TabsPanel key="first" label="First" value="first">
				<p>First tab content.</p>
			</TabsPanel>,
			<TabsPanel key="second" label="Second (Initial)" value="second">
				<p>This tab is selected initially.</p>
			</TabsPanel>,
			<TabsPanel key="third" label="Third" value="third">
				<p>Third tab content.</p>
			</TabsPanel>,
		],
	},
};

// ============================================
// Site examples
// ============================================

export const DefaultLLM: RecipeStory = {
	name: 'Default (LLM)',
	render: () => <DefaultExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(defaultSource),
};

export const ScopedLLM: RecipeStory = {
	name: 'Scoped (LLM)',
	render: () => <ScopedExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(scopedSource),
};
