import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { fn } from 'storybook/test';
import Modal from '../index';
import Button from '../../button';
import IconSettings from '../../icon-settings';
import { recipeParameters } from '../../../.storybook/recipe';
import DefaultExample from '../__examples__/default';
import defaultSource from '../__examples__/default?raw';
import DirectionalFooterExample from '../__examples__/directional-footer';
import directionalFooterSource from '../__examples__/directional-footer?raw';
import SizesExample from '../__examples__/sizes';
import sizesSource from '../__examples__/sizes?raw';
import NoHeaderExample from '../__examples__/no-header';
import noHeaderSource from '../__examples__/no-header?raw';
import PromptsExample from '../__examples__/prompts';
import promptsSource from '../__examples__/prompts?raw';
import NotDismissibleExample from '../__examples__/not-dismissible';
import notDismissibleSource from '../__examples__/not-dismissible?raw';
import TopAlignedExample from '../__examples__/top-aligned';
import topAlignedSource from '../__examples__/top-aligned?raw';
import CustomHeaderExample from '../__examples__/custom-header';
import customHeaderSource from '../__examples__/custom-header?raw';
import TaglinesExample from '../__examples__/taglines';
import taglinesSource from '../__examples__/taglines?raw';
import CustomParentExample from '../__examples__/custom-parent';
import customParentSource from '../__examples__/custom-parent?raw';

// Decorators are typed constants: an inline one makes `satisfies Meta` infer
// `never` for union props.
const iconSettingsDecorator: Decorator = (Story) => (
	<div className="slds-p-around_medium">
		<IconSettings iconPath="/assets/icons">
			<Story />
		</IconSettings>
	</div>
);

// The recipes open a Modal from a button. Storybook's preview calls
// `Settings.setAppElement`, so they leave it out; an app calls it once at
// startup.
const meta = {
	title: 'Components/Modal',
	// The sidebar shows a Controls icon; recipe stories swap it for a code icon.
	tags: ['controls'],
	component: Modal,
	args: {
		isOpen: false,
		heading: 'Modal header',
		children: 'Modal content',
		onRequestClose: fn(),
	},
	argTypes: {
		onRequestClose: { control: false },
		footer: { control: false },
		children: { control: 'text' },
		size: { control: 'select', options: ['small', 'medium', 'large'] },
		prompt: {
			control: 'select',
			options: [
				undefined,
				'success',
				'warning',
				'error',
				'wrench',
				'offline',
				'info',
			],
		},
		align: { control: 'radio', options: ['center', 'top'] },
	},
	// `isOpen` is controlled: the button and `onRequestClose` update the
	// story's args, so the Controls panel follows them.
	render: function Render(args) {
		const [, updateArgs] = useArgs();
		const close = () => updateArgs({ isOpen: false });
		return (
			<>
				<Button
					label="Open Modal"
					onClick={() => updateArgs({ isOpen: true })}
				/>
				<Modal
					{...args}
					// A modal without a footer has no bottom edge and looks broken.
					footer={[
						<Button key="cancel" label="Cancel" onClick={close} />,
						<Button key="ok" label="OK" variant="brand" onClick={close} />,
					]}
					onRequestClose={(event, data) => {
						updateArgs({ isOpen: false });
						args.onRequestClose?.(event, data);
					}}
				>
					<div className="slds-p-around_medium">{args.children}</div>
				</Modal>
			</>
		);
	},
	decorators: [iconSettingsDecorator],
	parameters: {
		docs: {
			description: {
				// One line: an indented second line is a Markdown code block.
				component:
					'The Modal component is used for the Lightning Design System Modal and Notification > Prompt components. The Modal opens from a state change outside of the component itself (pass this state to the `isOpen` prop).',
			},
		},
	},
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	render: () => <DefaultExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(defaultSource),
};

export const DirectionalFooter: Story = {
	render: () => <DirectionalFooterExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(directionalFooterSource),
};

export const Sizes: Story = {
	render: () => <SizesExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(sizesSource),
};

export const NoHeader: Story = {
	render: () => <NoHeaderExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(noHeaderSource),
};

export const Prompts: Story = {
	render: () => <PromptsExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(promptsSource),
};

export const NotDismissible: Story = {
	render: () => <NotDismissibleExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(notDismissibleSource),
};

export const TopAligned: Story = {
	render: () => <TopAlignedExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(topAlignedSource),
};

export const CustomHeader: Story = {
	render: () => <CustomHeaderExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(customHeaderSource),
};

export const Taglines: Story = {
	render: () => <TaglinesExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(taglinesSource),
};

export const CustomParent: Story = {
	render: () => <CustomParentExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(customParentSource),
};

// Control stories: each opens the meta's Modal with these props. Change them
// in the Controls panel.

export const Large: Story = {
	args: { heading: 'Large Modal', size: 'large' },
};

export const Medium: Story = {
	args: { heading: 'Medium Modal', size: 'medium' },
};

export const Small: Story = {
	args: { heading: 'Small Modal', size: 'small' },
};

export const PromptError: Story = {
	args: {
		heading: 'Delete Record',
		prompt: 'error',
		children:
			'Are you sure you want to delete this record? This action cannot be undone.',
	},
};

export const PromptWarning: Story = {
	args: {
		heading: 'Warning',
		prompt: 'warning',
		children:
			'You are about to leave this page. Any unsaved changes will be lost.',
	},
};

export const PromptSuccess: Story = {
	args: {
		heading: 'Success!',
		prompt: 'success',
		children: 'Your changes have been saved successfully.',
	},
};

export const PromptInfo: Story = {
	args: {
		heading: 'Information',
		prompt: 'info',
		children:
			'This feature requires additional configuration. Please contact your administrator for assistance.',
	},
};

// Open on load, for visual checks of one story. It is not on the docs page,
// where an open modal covers the page and hides the other stories.
export const AlwaysOpen: Story = {
	tags: ['!autodocs'],
	args: {
		isOpen: true,
		heading: 'Always Open Modal',
		tagline: 'This modal is open when the story loads',
		children: 'Use the Controls panel to change the props.',
	},
	parameters: {
		docs: {
			description: {
				story:
					'This modal is open when the story loads. In an app, keep `isOpen` in state and set it to `false` in `onRequestClose`.',
			},
		},
	},
};
