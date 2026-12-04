import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { fn } from 'storybook/test';
import Button from '../../button';
import IconSettings from '../../icon-settings';
import DockedComposer from '../';
import { recipeParameters } from '../../../.storybook/recipe';
import BaseExample from '../__examples__/base';
import baseSource from '../__examples__/base?raw';
import InteractiveExample from '../__examples__/interactive';
import interactiveSource from '../__examples__/interactive?raw';
import MinimizedExample from '../__examples__/minimized';
import minimizedSource from '../__examples__/minimized?raw';

const iconSettingsDecorator: Decorator = (Story) => (
	<div
		className="slds-p-around_medium"
		style={{ minHeight: '300px', position: 'relative' }}
	>
		<IconSettings iconPath="/assets/icons">
			<Story />
		</IconSettings>
	</div>
);

const meta = {
	title: 'Components/DockedComposer',
	tags: ['controls'],
	component: DockedComposer,
	decorators: [iconSettingsDecorator],
	args: {
		header: 'New Email',
		isOpen: true,
		events: {
			onRequestMinimize: fn(),
			onRequestExpand: fn(),
			onRequestClose: fn(),
		},
	},
	argTypes: {
		events: { control: false },
	},
	// `isOpen` is controlled: minimize and expand update the story's args.
	render: function Render(args) {
		const [, updateArgs] = useArgs();
		return (
			<DockedComposer
				{...args}
				events={{
					...args.events,
					onRequestMinimize: (event) => {
						updateArgs({ isOpen: false });
						args.events?.onRequestMinimize?.(event);
					},
					onRequestExpand: (event) => {
						updateArgs({ isOpen: true });
						args.events?.onRequestExpand?.(event);
					},
				}}
			/>
		);
	},
} satisfies Meta<typeof DockedComposer>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Open state */
export const Open: Story = {
	args: {
		body: (
			<div className="slds-p-around_medium">
				<p>Email composer content goes here...</p>
				<div className="slds-m-top_small slds-text-align_right">
					<Button label="Send" variant="brand" />
				</div>
			</div>
		),
	},
};

/** Closed state */
export const Closed: Story = {
	args: { isOpen: false },
};

/** Interactive */
export const Interactive: Story = {
	render: () => <InteractiveExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(interactiveSource),
};

// ============================================
// Doc Site Examples
// ============================================

export const DocSiteBase: Story = {
	render: () => <BaseExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(baseSource),
};

export const DocSiteMinimized: Story = {
	render: () => <MinimizedExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(minimizedSource),
};
