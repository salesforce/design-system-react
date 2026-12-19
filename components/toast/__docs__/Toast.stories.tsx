import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import IconSettings from '../../icon-settings';
import Toast from '../';
import { recipeParameters } from '../../../.storybook/recipe';
import AllVariantsExample from '../__examples__/all-variants';
import allVariantsSource from '../__examples__/all-variants?raw';
import ToggleToastExample from '../__examples__/toggle-toast';
import toggleToastSource from '../__examples__/toggle-toast?raw';
import InfoExample from '../__examples__/info';
import infoSource from '../__examples__/info?raw';
import SuccessExample from '../__examples__/success';
import successSource from '../__examples__/success?raw';
import WarningExample from '../__examples__/warning';
import warningSource from '../__examples__/warning?raw';
import ErrorExample from '../__examples__/error';
import errorSource from '../__examples__/error?raw';
import ErrorWithDetailsExample from '../__examples__/error-with-details';
import errorWithDetailsSource from '../__examples__/error-with-details?raw';

const iconSettingsDecorator: Decorator = (Story) => (
	<div className="slds-p-around_medium">
		<IconSettings iconPath="/assets/icons">
			<Story />
		</IconSettings>
	</div>
);

// ToastContainer is `position: fixed`. A transform makes this box its
// containing block, so the container shows inside the story.
const containedDecorator: Decorator = (Story) => (
	<div style={{ height: '8rem', transform: 'translateZ(0)' }}>
		<Story />
	</div>
);

const meta = {
	title: 'Components/Toast',
	tags: ['controls'],
	component: Toast,
	decorators: [iconSettingsDecorator],
	args: {
		dismissible: true,
		onClickHeadingLink: fn(),
		onRequestClose: fn(),
	},
	argTypes: {
		variant: {
			control: { type: 'select' },
			options: ['info', 'success', 'warning', 'error'],
		},
		onClickHeadingLink: { control: false },
		onRequestClose: { control: false },
	},
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default info toast
export const Info: Story = {
	args: {
		variant: 'info',
		labels: {
			heading: 'Info Toast',
			details: 'This is an informational message.',
		},
	},
};

// Success toast
export const Success: Story = {
	args: {
		variant: 'success',
		labels: {
			heading: 'Success Toast',
			details: 'Your changes have been saved successfully.',
		},
	},
};

// Warning toast
export const Warning: Story = {
	args: {
		variant: 'warning',
		labels: {
			heading: 'Warning Toast',
			details: 'Please review your input before proceeding.',
		},
	},
};

// Error toast
export const Error: Story = {
	args: {
		variant: 'error',
		labels: {
			heading: 'Error Toast',
			details: 'An error occurred while processing your request.',
		},
	},
};

// Toast with heading link
export const WithHeadingLink: Story = {
	args: {
		variant: 'info',
		labels: {
			heading: 'Click the link:',
			headingLink: 'View Details',
		},
	},
};

// Toast with details
export const ErrorWithDetails: Story = {
	args: {
		variant: 'error',
		labels: {
			heading: 'Cannot Save Record',
			details: 'The following fields are required: Name, Email, Phone.',
		},
	},
};

// Toast with close callback
export const WithCloseCallback: Story = {
	args: {
		variant: 'success',
		labels: {
			heading: 'Closable Toast',
			details: 'Click the X to trigger onRequestClose callback.',
		},
	},
};

// Toast with auto-dismiss
export const WithDuration: Story = {
	args: {
		variant: 'info',
		labels: {
			heading: 'Auto-dismiss Toast',
			details: 'This toast will disappear after 5 seconds.',
		},
		duration: 5000,
	},
};

// All variants showcase
export const AllVariants: Story = {
	render: () => <AllVariantsExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(allVariantsSource),
};

// A toast in a ToastContainer, closed by the Close button and reopened
export const Toggle: Story = {
	render: () => <ToggleToastExample />,
	decorators: [containedDecorator],
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(toggleToastSource),
};

// ============================================
// Site examples
// ============================================

export const InfoLLM: Story = {
	name: 'Info (LLM)',
	render: () => <InfoExample />,
	decorators: [containedDecorator],
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(infoSource),
};

export const SuccessLLM: Story = {
	name: 'Success (LLM)',
	render: () => <SuccessExample />,
	decorators: [containedDecorator],
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(successSource),
};

export const WarningLLM: Story = {
	name: 'Warning (LLM)',
	render: () => <WarningExample />,
	decorators: [containedDecorator],
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(warningSource),
};

export const ErrorLLM: Story = {
	name: 'Error (LLM)',
	render: () => <ErrorExample />,
	decorators: [containedDecorator],
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(errorSource),
};

export const ErrorWithDetailsLLM: Story = {
	name: 'Error With Details (LLM)',
	render: () => <ErrorWithDetailsExample />,
	decorators: [containedDecorator],
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(errorWithDetailsSource),
};
