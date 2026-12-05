import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import IconSettings from '../../icon-settings';
import Popover from '../index';
import Button from '../../button';
import { recipeParameters } from '../../../.storybook/recipe';
import HeaderExample from '../__examples__/header';
import headerSource from '../__examples__/header?raw';
import AlternativeHeaderExample from '../__examples__/alternative-header';
import alternativeHeaderSource from '../__examples__/alternative-header?raw';
import ControlledWithFooterExample from '../__examples__/controlled-with-footer';
import controlledWithFooterSource from '../__examples__/controlled-with-footer?raw';
import CustomTargetExample from '../__examples__/custom-target';
import customTargetSource from '../__examples__/custom-target?raw';
import ErrorExample from '../__examples__/error';
import errorSource from '../__examples__/error?raw';
import FeatureExample from '../__examples__/feature';
import featureSource from '../__examples__/feature?raw';
import WalkthroughExample from '../__examples__/walkthrough';
import walkthroughSource from '../__examples__/walkthrough?raw';
import WalkthroughActionExample from '../__examples__/walkthrough-action';
import walkthroughActionSource from '../__examples__/walkthrough-action?raw';
import WarningExample from '../__examples__/warning';
import warningSource from '../__examples__/warning?raw';
import EditDialogExample from '../__examples__/edit-dialog';
import editDialogSource from '../__examples__/edit-dialog?raw';
import AlignmentsExample from '../__examples__/alignments';
import alignmentsSource from '../__examples__/alignments?raw';
import ControlledExample from '../__examples__/controlled';
import controlledSource from '../__examples__/controlled?raw';
import WalkthroughOnAnchorExample from '../__examples__/walkthrough-on-anchor';
import walkthroughOnAnchorSource from '../__examples__/walkthrough-on-anchor?raw';

// Decorators are typed constants: an inline one makes `satisfies Meta` infer
// `never` for union props.
const iconSettingsDecorator: Decorator = (Story) => (
	<div className="slds-p-around_large" style={{ minHeight: '300px' }}>
		<IconSettings iconPath="/assets/icons">
			<Story />
		</IconSettings>
	</div>
);

const meta = {
	title: 'Components/Popover',
	// The sidebar shows a Controls icon; recipe stories swap it for a code icon.
	tags: ['controls'],
	component: Popover,
	decorators: [iconSettingsDecorator],
	argTypes: {
		align: {
			control: { type: 'select' },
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
		},
		variant: {
			control: { type: 'select' },
			options: [
				'base',
				'error',
				'warning',
				'feature',
				'walkthrough',
				'walkthrough-action',
			],
		},
	},
} satisfies Meta<typeof Popover>;

export default meta;
type Story = StoryObj<typeof meta>;
// Recipes render an `__examples__` file and set no args.
type RecipeStory = StoryObj<typeof Popover>;

// Default popover
export const Default: Story = {
	args: {
		body: 'This is a default popover with some helpful information.',
		heading: 'Popover Title',
		id: 'default-popover',
		children: <Button label="Click to open" />,
	},
};

// Controlled popover
export const Controlled: RecipeStory = {
	render: () => <ControlledExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(controlledSource),
};

// Different alignments
export const Alignments: RecipeStory = {
	render: () => <AlignmentsExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(alignmentsSource),
};

// Error variant
export const ErrorVariant: Story = {
	args: {
		body: 'There was an error processing your request. Please try again.',
		heading: 'Error',
		variant: 'error',
		id: 'error-popover',
		children: <Button label="Show Error" variant="destructive" />,
	},
};

// Warning variant
export const WarningVariant: Story = {
	args: {
		body: 'This action may have unintended consequences. Please review before continuing.',
		heading: 'Warning',
		variant: 'warning',
		id: 'warning-popover',
		children: <Button label="Show Warning" />,
	},
};

// Feature variant
export const FeatureVariant: Story = {
	args: {
		body: 'Check out this exciting new feature that will help you be more productive!',
		heading: 'New Feature',
		variant: 'feature',
		icon: <span className="slds-icon_container">✨</span>,
		footerWalkthroughActions: <Button label="Learn More" variant="neutral" />,
		id: 'feature-popover',
		children: <Button label="Learn More" variant="brand" />,
	},
};

// Walkthrough variant
export const WalkthroughVariant: Story = {
	args: {
		body: 'This is where you can find all your recent activities and notifications.',
		heading: 'Welcome!',
		variant: 'walkthrough',
		stepText: 'Step 1 of 3',
		footerWalkthroughActions: (
			<>
				<Button label="Skip" variant="neutral" />
				<Button label="Next" variant="brand" className="slds-m-left_x-small" />
			</>
		),
		id: 'walkthrough-popover',
		children: <Button label="Start Tour" variant="brand" />,
	},
};

// A walkthrough step that points at part of the page instead of a button that opens it
export const WalkthroughOnAnchor: RecipeStory = {
	render: () => <WalkthroughOnAnchorExample />,
	tags: ['!controls', 'recipe'],
	parameters: {
		...recipeParameters(walkthroughOnAnchorSource),
		docs: {
			...recipeParameters(walkthroughOnAnchorSource).docs,
			description: {
				story:
					'With `openOn="none"` the first child is only an anchor: Popover points at it without adding `aria-haspopup`, `tabIndex`, an `id` or handlers, and the parent opens and closes it through `isOpen`.',
			},
		},
	},
};

// Walkthrough action variant
export const WalkthroughActionVariant: Story = {
	args: {
		body: 'Click this button to create a new record.',
		heading: 'Create New',
		variant: 'walkthrough-action',
		stepText: 'Step 2 of 3',
		id: 'walkthrough-action-popover',
		children: <Button label="Show Action" variant="brand" />,
	},
};

// With footer
export const WithFooter: Story = {
	args: {
		body: 'This popover has a custom footer with action buttons.',
		heading: 'Popover with Footer',
		footer: (
			<div className="slds-grid slds-grid_align-end">
				<Button label="Cancel" variant="neutral" />
				<Button label="Save" variant="brand" className="slds-m-left_x-small" />
			</div>
		),
		id: 'footer-popover',
		children: <Button label="Open" />,
	},
};

// No nubbin
export const NoNubbin: Story = {
	args: {
		body: 'This popover has no nubbin (arrow pointer).',
		heading: 'No Nubbin',
		hasNoNubbin: true,
		id: 'no-nubbin-popover',
		children: <Button label="Open" />,
	},
};

// No close button
export const NoCloseButton: Story = {
	args: {
		body: 'This popover has no close button. Click outside or press Escape to close.',
		heading: 'No Close Button',
		hasNoCloseButton: true,
		id: 'no-close-popover',
		children: <Button label="Open" />,
	},
};

// ============================================
// Doc Site Examples
// ============================================

export const DocSiteHeader: RecipeStory = {
	render: () => <HeaderExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(headerSource),
};

export const DocSiteAlternativeHeader: RecipeStory = {
	render: () => <AlternativeHeaderExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(alternativeHeaderSource),
};

export const DocSiteControlledWithFooter: RecipeStory = {
	render: () => <ControlledWithFooterExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(controlledWithFooterSource),
};

export const DocSiteCustomTarget: RecipeStory = {
	render: () => <CustomTargetExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(customTargetSource),
};

export const DocSiteError: RecipeStory = {
	render: () => <ErrorExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(errorSource),
};

export const DocSiteFeature: RecipeStory = {
	render: () => <FeatureExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(featureSource),
};

export const DocSiteWalkthrough: RecipeStory = {
	render: () => <WalkthroughExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(walkthroughSource),
};

export const DocSiteWalkthroughAction: RecipeStory = {
	render: () => <WalkthroughActionExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(walkthroughActionSource),
};

export const DocSiteWarning: RecipeStory = {
	render: () => <WarningExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(warningSource),
};

export const DocSiteEditDialog: RecipeStory = {
	render: () => <EditDialogExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(editDialogSource),
};
