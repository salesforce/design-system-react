import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import IconSettings from '../../icon-settings';
import TrialBar from '../index';
import { recipeParameters } from '../../../.storybook/recipe';
import DefaultExample from '../__examples__/default';
import defaultSource from '../__examples__/default?raw';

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
	title: 'Components/TrialBar',
	// The sidebar shows a Controls icon; recipe stories swap it for a code icon.
	tags: ['controls'],
	component: TrialBar,
	decorators: [iconSettingsDecorator],
} satisfies Meta<typeof TrialBar>;

export default meta;
type Story = StoryObj<typeof meta>;

// The trial bar takes TrialBarButton and TrialBarDropdown children, so the
// story is a recipe. It is also the doc site example.
export const DefaultStory: Story = {
	name: 'Default',
	render: () => <DefaultExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(defaultSource),
};
