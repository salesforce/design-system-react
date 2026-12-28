import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

import Tooltip from '../index';
import Icon from '../../icon';
import Button from '../../button';
import IconSettings from '../../icon-settings';
import { recipeParameters } from '../../../.storybook/recipe';
import AllAlignmentsExample from '../__examples__/all-alignments';
import allAlignmentsSource from '../__examples__/all-alignments?raw';
import BaseExample from '../__examples__/base';
import baseSource from '../__examples__/base?raw';
import ButtonExample from '../__examples__/button';
import buttonSource from '../__examples__/button?raw';
import ButtonGroupExample from '../__examples__/button-group';
import buttonGroupSource from '../__examples__/button-group?raw';
import ControlledExample from '../__examples__/controlled';
import controlledSource from '../__examples__/controlled?raw';
import IconButtonsExample from '../__examples__/icon-buttons';
import iconButtonsSource from '../__examples__/icon-buttons?raw';
import IconVariantsExample from '../__examples__/icon-variants';
import iconVariantsSource from '../__examples__/icon-variants?raw';
import LearnMoreExample from '../__examples__/learn-more';
import learnMoreSource from '../__examples__/learn-more?raw';

// Decorators are typed constants: an inline one makes `satisfies Meta` infer
// `never` for union props.
const iconSettingsDecorator: Decorator = (Story) => (
	<div
		className="slds-p-around_medium slds-m-horizontal_x-large"
		style={{
			margin: '150px auto',
			width: '500px',
		}}
	>
		<IconSettings iconPath="/assets/icons">
			<Story />
		</IconSettings>
	</div>
);

const meta = {
	title: 'Components/Tooltip',
	// The sidebar shows a Controls icon; recipe stories swap it for a code icon.
	tags: ['controls'],
	component: Tooltip,
	decorators: [iconSettingsDecorator],
	parameters: {
		docs: {
			description: {
				// One line per paragraph: an indented line is a Markdown code block.
				component:
					'The Tooltip component displays contextual information on hover or focus. Pass the element that triggers it (a button, link, or any focusable element) as `trigger`, and it shows a small popover with additional information.\n\n**Accessibility**: The trigger element must be focusable (have tabIndex or be naturally focusable like buttons/anchors) so keyboard users can access the tooltip.',
			},
		},
	},
	argTypes: {
		align: {
			control: 'select',
			options: [
				'top',
				'top left',
				'top right',
				'right',
				'right top',
				'right bottom',
				'bottom',
				'bottom left',
				'bottom right',
				'left',
				'left top',
				'left bottom',
			],
			description: 'Alignment of the Tooltip relative to the trigger element',
		},
		theme: {
			control: 'select',
			options: ['info', 'error'],
			description: 'Theme of tooltip: info (blue) or error (red)',
		},
		iconVariant: {
			control: 'select',
			options: ['bare', 'error', 'inverse', 'warning'],
			description: 'Styles the default info icon trigger (no `trigger`)',
		},
		variant: {
			control: 'select',
			options: ['base', 'learnMore', 'list-item'],
			description: 'Determines the type of the tooltip',
		},
		position: {
			control: 'select',
			options: ['absolute', 'overflowBoundaryElement', 'relative'],
			description: 'Positioning strategy for the tooltip',
		},
		hoverOpenDelay: {
			control: 'number',
			description: 'Delay in milliseconds before tooltip opens',
		},
		hoverCloseDelay: {
			control: 'number',
			description: 'Delay in milliseconds before tooltip closes',
		},
		isOpen: {
			control: 'boolean',
			description:
				'Controlled open state. When set, the tooltip only opens and closes when this prop changes',
		},
		hasAnchoredNubbin: {
			control: 'boolean',
			description: 'Use anchored nubbin attached to trigger',
		},
		trigger: { control: false },
		hasStaticAlignment: {
			control: 'boolean',
			description: 'Disable automatic alignment flipping',
		},
	},
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

const tooltipContent =
	'Sit nulla est ex deserunt exercitation anim occaecat. Nostrud ullamco deserunt aute id consequat veniam incididunt duis in sint irure nisi.';

// Default story
export const Default: Story = {
	args: {
		content: tooltipContent,
		align: 'top',
		trigger: <Button label="Hover Me" />,
	},
};

// Open state (for visual testing)
export const Open: Story = {
	args: {
		content: tooltipContent,
		align: 'bottom',
		isOpen: true,
		id: 'tooltip-open',
		dialogClassName: 'dialog-classname',
		trigger: <Button label="Trigger Tooltip" />,
	},
};

// Theme variants
export const InfoTheme: Story = {
	args: {
		content: 'This is an informational tooltip',
		theme: 'info',
		isOpen: true,
		align: 'bottom',
		trigger: <Button label="Info Theme" />,
	},
};

export const ErrorTheme: Story = {
	args: {
		content: 'This is an error/warning tooltip',
		theme: 'error',
		isOpen: true,
		align: 'bottom',
		trigger: <Button label="Error Theme" variant="destructive" />,
	},
};

// Learn More variant
export const LearnMore: Story = {
	args: {
		content: 'Click the info icon to learn more about this feature.',
		variant: 'learnMore',
		align: 'right',
		onClickTrigger: fn(),
	},
	argTypes: { onClickTrigger: { control: false } },
	parameters: {
		docs: {
			description: {
				story:
					'The Learn More variant displays an info icon as the trigger. When no `trigger` is provided and `onClickTrigger` is set, it renders as a clickable link.',
			},
		},
	},
};

// All alignments
export const AllAlignments: Story = {
	render: () => <AllAlignmentsExample />,
	tags: ['!controls', 'recipe'],
	parameters: {
		...recipeParameters(allAlignmentsSource),
		docs: {
			...recipeParameters(allAlignmentsSource).docs,
			description: {
				story:
					'Tooltips can be aligned in 12 different positions relative to the trigger element.',
			},
		},
	},
};

// With Icon trigger
export const WithIconTrigger: Story = {
	args: {
		content: 'This is a case record',
		align: 'right',
		isOpen: true,
		// `Icon` takes no `tabIndex`, so wrap it to make the trigger focusable.
		trigger: (
			// eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
			<span tabIndex={0}>
				<Icon
					assistiveText={{ label: 'Case Icon' }}
					category="standard"
					name="case"
					size="small"
				/>
			</span>
		),
	},
};

// With span trigger
export const WithSpanTrigger: Story = {
	args: {
		content: 'You can use any focusable element as a trigger',
		align: 'bottom',
		isOpen: true,
		trigger: (
			<span
				// eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
				tabIndex={0}
				style={{ textDecoration: 'underline', cursor: 'help' }}
			>
				Hover over this text
			</span>
		),
	},
};

// With delay
export const WithDelay: Story = {
	args: {
		content: tooltipContent,
		hoverOpenDelay: 500,
		hoverCloseDelay: 300,
		align: 'bottom',
		trigger: <Button label="Hover (500ms delay)" />,
	},
	parameters: {
		docs: {
			description: {
				story:
					'You can configure open and close delays. This example has a 500ms open delay and 300ms close delay.',
			},
		},
	},
};

// With anchored nubbin
export const AnchoredNubbin: Story = {
	args: {
		content: tooltipContent,
		hasAnchoredNubbin: true,
		hasStaticAlignment: true,
		align: 'bottom',
		isOpen: true,
		trigger: <Button label="Anchored Nubbin" />,
	},
	parameters: {
		docs: {
			description: {
				story:
					'The anchored nubbin variant attaches the arrow directly to the trigger element. Use `hasStaticAlignment: true` with this feature.',
			},
		},
	},
};

// In Button Group
export const InButtonGroup: Story = {
	render: () => <IconButtonsExample />,
	tags: ['!controls', 'recipe'],
	parameters: {
		...recipeParameters(iconButtonsSource),
		docs: {
			...recipeParameters(iconButtonsSource).docs,
			description: {
				story:
					'Tooltips work well with icon buttons in a button group to provide context about each action.',
			},
		},
	},
};

// Controlled state
export const Controlled: Story = {
	render: () => <ControlledExample />,
	tags: ['!controls', 'recipe'],
	parameters: {
		...recipeParameters(controlledSource),
		docs: {
			...recipeParameters(controlledSource).docs,
			description: {
				story:
					'Use the `isOpen` prop to control tooltip visibility programmatically. When set, the tooltip only follows the prop: handle `onRequestOpen`/`onRequestClose` to also open and close it on hover, focus and Escape.',
			},
		},
	},
};

// Default trigger (no `trigger`)
export const DefaultTrigger: Story = {
	args: {
		content: 'Helpful information about this feature',
		align: 'right',
	},
	parameters: {
		docs: {
			description: {
				story:
					'When no `trigger` is provided, Tooltip renders a default info icon button as the trigger.',
			},
		},
	},
};

// Icon variants on the default trigger (matches lightning-helptext icon-variant)
export const IconVariants: Story = {
	render: () => <IconVariantsExample />,
	tags: ['!controls', 'recipe'],
	parameters: {
		...recipeParameters(iconVariantsSource),
		docs: {
			...recipeParameters(iconVariantsSource).docs,
			description: {
				story:
					'The `iconVariant` prop styles the default info icon trigger, like `icon-variant` on `lightning-helptext`. Use `inverse` on dark backgrounds, and `warning` or `error` to draw attention to the help text.',
			},
		},
	},
};

// ============================================
// Site examples
// ============================================

export const Base: Story = {
	render: () => <BaseExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(baseSource),
};

export const ButtonLLM: Story = {
	name: 'Button (LLM)',
	render: () => <ButtonExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(buttonSource),
};

export const ButtonGroup: Story = {
	render: () => <ButtonGroupExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(buttonGroupSource),
};

export const LearnMoreLLM: Story = {
	name: 'Learn More (LLM)',
	render: () => <LearnMoreExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(learnMoreSource),
};
