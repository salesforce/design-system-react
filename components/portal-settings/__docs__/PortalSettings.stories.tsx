import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import IconSettings from '../../icon-settings';
import PortalSettings from '../index';
import { recipeParameters } from '../../../.storybook/recipe';
import DefaultExample from '../__examples__/default';
import defaultSource from '../__examples__/default?raw';
import OverrideExample from '../__examples__/override';
import overrideSource from '../__examples__/override?raw';

// Decorators are typed constants: an inline one makes `satisfies Meta` infer
// `never` for union props.
const iconSettingsDecorator: Decorator = (Story) => (
	<div className="slds-p-around_medium">
		<IconSettings iconPath="/assets/icons">
			<Story />
		</IconSettings>
	</div>
);

// PortalSettings is a provider with no markup of its own, so every story is a
// recipe that shows how the provider is set up.
const meta = {
	title: 'Components/PortalSettings',
	// The sidebar shows a Controls icon; recipe stories swap it for a code icon.
	tags: ['controls'],
	component: PortalSettings,
	decorators: [iconSettingsDecorator],
} satisfies Meta<typeof PortalSettings>;

export default meta;
type Story = StoryObj<typeof meta>;

export const DefaultNotUsed: Story = {
	name: 'Default, not used',
	render: () => <DefaultExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(defaultSource),
};

export const OverrideStory: Story = {
	name: 'Override',
	render: () => <OverrideExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(overrideSource),
};
