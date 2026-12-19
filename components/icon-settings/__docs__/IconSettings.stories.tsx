import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import IconSettings from '../index';
import { recipeParameters } from '../../../.storybook/recipe';
import IconPathExample from '../__examples__/icon-path';
import iconPathSource from '../__examples__/icon-path?raw';
import SpriteExample from '../__examples__/sprite';
import spriteSource from '../__examples__/sprite?raw';
import OnRequestIconPathExample from '../__examples__/on-request-icon-path';
import onRequestIconPathSource from '../__examples__/on-request-icon-path?raw';

// Decorators are typed constants: an inline one makes `satisfies Meta` infer
// `never` for union props.
const pageDecorator: Decorator = (Story) => (
	<div className="slds-p-around_medium">
		<Story />
	</div>
);

// IconSettings is a provider with no markup of its own, so every story is a
// recipe that shows how the provider is set up.
const meta = {
	title: 'Components/IconSettings',
	// The sidebar shows a Controls icon; recipe stories swap it for a code icon.
	tags: ['controls'],
	component: IconSettings,
	args: { children: null },
	decorators: [pageDecorator],
} satisfies Meta<typeof IconSettings>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BaseIconPath: Story = {
	name: 'Base: Icon path',
	render: () => <IconPathExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(iconPathSource),
};

export const BaseSpriteImportsNoTest: Story = {
	name: 'Base: Sprite imports NoTest',
	render: () => <SpriteExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(spriteSource),
};

export const BaseOnRequestIconPathNoTest: Story = {
	name: 'Base: OnRequestIconPath NoTest',
	render: () => <OnRequestIconPathExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(onRequestIconPathSource),
};
