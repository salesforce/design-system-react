import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import Alert from '../../alert';
import IconSettings from '../../icon-settings';
import { recipeParameters } from '../../../.storybook/recipe';
import AllVariantsExample from '../__examples__/all-variants';
import allVariantsSource from '../__examples__/all-variants?raw';
import DismissableExample from '../__examples__/dismissable';
import dismissableSource from '../__examples__/dismissable?raw';
import DismissibleInteractiveExample from '../__examples__/dismissible-interactive';
import dismissibleInteractiveSource from '../__examples__/dismissible-interactive?raw';
import ErrorExample from '../__examples__/error';
import errorSource from '../__examples__/error?raw';
import InfoExample from '../__examples__/info';
import infoSource from '../__examples__/info?raw';
import OfflineExample from '../__examples__/offline';
import offlineSource from '../__examples__/offline?raw';
import WarningExample from '../__examples__/warning';
import warningSource from '../__examples__/warning?raw';

const iconSettingsDecorator: Decorator = (Story) => (
	<div className="slds-p-around_medium slds-p-top_xx-large">
		<IconSettings iconPath="/assets/icons">
			<Story />
		</IconSettings>
	</div>
);

const meta = {
	title: 'Components/Alert',
	tags: ['controls'],
	component: Alert,
	decorators: [iconSettingsDecorator],
	args: {
		onClickHeadingLink: fn(),
		onRequestClose: fn(),
	},
	argTypes: {
		variant: {
			control: 'select',
			options: ['info', 'warning', 'error', 'offline'],
		},
		dismissible: {
			control: 'boolean',
		},
		onClickHeadingLink: { control: false },
		onRequestClose: { control: false },
	},
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Info alert for neutral information */
export const Info: Story = {
	args: {
		variant: 'info',
		labels: {
			heading: 'Scheduled Maintenance: Sunday March 15, 8:00 AM-10:00 AM PST',
		},
	},
};

/** Warning alert for important notices */
export const Warning: Story = {
	args: {
		variant: 'warning',
		labels: {
			heading: 'Your browser is outdated. Please update to the latest version.',
		},
	},
};

/** Error alert for critical issues */
export const ErrorAlert: Story = {
	args: {
		variant: 'error',
		labels: {
			heading: 'Your browser has critical security vulnerabilities.',
			headingLink: 'Learn more',
		},
	},
};

/** Offline alert for connectivity issues */
export const Offline: Story = {
	args: {
		variant: 'offline',
		labels: {
			heading: "You're offline. Check your connection and try again.",
		},
	},
};

/** Dismissible alert with close button */
export const Dismissible: Story = {
	args: {
		variant: 'info',
		dismissible: true,
		labels: {
			heading: 'This alert can be dismissed.',
		},
	},
};

/** Interactive dismissible alert */
export const DismissibleInteractive: Story = {
	render: () => <DismissibleInteractiveExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(dismissibleInteractiveSource),
};

/** Alert with heading link */
export const WithHeadingLink: Story = {
	args: {
		variant: 'info',
		labels: {
			heading: 'A new version is available.',
			headingLink: 'Update now',
		},
	},
};

/** All variants comparison */
export const AllVariants: Story = {
	render: () => <AllVariantsExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(allVariantsSource),
};

// ============================================
// Site examples
// ============================================

export const InfoLLM: Story = {
	name: 'Info (LLM)',
	render: () => <InfoExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(infoSource),
};

export const WarningLLM: Story = {
	name: 'Warning (LLM)',
	render: () => <WarningExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(warningSource),
};

export const OfflineLLM: Story = {
	name: 'Offline (LLM)',
	render: () => <OfflineExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(offlineSource),
};

export const Error: Story = {
	render: () => <ErrorExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(errorSource),
};

export const Dismissable: Story = {
	render: () => <DismissableExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(dismissableSource),
};
