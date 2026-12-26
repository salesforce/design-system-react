import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import IconSettings from '../../icon-settings';
import Button from '../../button';
import { recipeParameters } from '../../../.storybook/recipe';
import BaseNeutralExample from '../__examples__/base-neutral';
import baseNeutralSource from '../__examples__/base-neutral?raw';
import BrandDisabledExample from '../__examples__/brand-disabled-destructive-inverse';
import brandDisabledSource from '../__examples__/brand-disabled-destructive-inverse?raw';
import ButtonIconsExample from '../__examples__/button-icons';
import buttonIconsSource from '../__examples__/button-icons?raw';

/**
 * Decorator for inverse/dark background stories.
 * Uses SLDS surface-inverse class for proper theming.
 */
const inverseDecorator: Decorator = (Story) => (
	<div
		className="slds-hint-parent slds-box"
		style={{
			backgroundColor: 'var(--slds-g-color-neutral-base-10, #181818)',
			padding: '1rem',
			borderRadius: '0.25rem',
		}}
	>
		<Story />
	</div>
);

// Decorators are typed constants: an inline one makes `satisfies Meta` infer
// `never` for Button's union props.
const iconSettingsDecorator: Decorator = (Story) => (
	<div className="slds-p-around_medium">
		<IconSettings iconPath="/assets/icons">
			<Story />
		</IconSettings>
	</div>
);

// SLDS global header markup; the container is position: fixed, so render it in place.
const globalHeaderDecorator: Decorator = (Story) => (
	<div className="slds-global-header_container" style={{ position: 'static' }}>
		<div className="slds-global-header slds-grid slds-grid_align-end">
			<ul className="slds-global-actions">
				<li className="slds-global-actions__item">
					<Story />
				</li>
			</ul>
		</div>
	</div>
);

const meta = {
	title: 'Components/Button',
	// The sidebar shows a Controls icon; recipe stories swap it for a code icon.
	tags: ['controls'],
	component: Button,
	args: { onClick: fn() },
	argTypes: { onClick: { control: false } },
	decorators: [iconSettingsDecorator],
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

// ============================================
// Basic Button Variants
// ============================================

export const Base: Story = {
	args: { label: 'Base', variant: 'base' },
};

export const Neutral: Story = {
	args: { label: 'Neutral' },
};

export const Brand: Story = {
	args: { label: 'Brand', variant: 'brand' },
};

export const Destructive: Story = {
	args: { label: 'Destructive', variant: 'destructive' },
};

export const Success: Story = {
	args: { label: 'Success', variant: 'success' },
};

export const Disabled: Story = {
	args: { label: 'Disabled', disabled: true },
};

// ============================================
// Button with Icons
// ============================================

export const NeutralWithLeftIcon: Story = {
	args: {
		label: 'Download',
		iconCategory: 'utility',
		iconName: 'download',
		iconPosition: 'left',
	},
};

export const NeutralWithRightIcon: Story = {
	args: {
		label: 'Settings',
		iconCategory: 'utility',
		iconName: 'settings',
		iconPosition: 'right',
	},
};

export const IconOnly: Story = {
	args: {
		variant: 'icon',
		assistiveText: { icon: 'Settings' },
		iconCategory: 'utility',
		iconName: 'settings',
		title: 'Settings',
	},
};

export const IconLarge: Story = {
	args: {
		variant: 'icon',
		assistiveText: { icon: 'Chat' },
		iconSize: 'large',
		iconCategory: 'utility',
		iconName: 'answer',
		title: 'Chat',
	},
};

export const IconXXSmall: Story = {
	args: {
		variant: 'icon',
		assistiveText: { icon: 'Close' },
		iconSize: 'xx-small',
		iconVariant: 'border-filled',
		iconCategory: 'utility',
		iconName: 'close',
		title: 'Close',
	},
};

export const GlobalHeaderIcon: Story = {
	args: {
		variant: 'icon',
		assistiveText: { icon: 'Help and Training' },
		iconCategory: 'utility',
		iconName: 'question',
		iconSize: 'small',
		iconVariant: 'global-header',
		title: 'Help and Training',
	},
	decorators: [globalHeaderDecorator],
};

// ============================================
// Inverse Buttons (for dark backgrounds)
// ============================================

export const InverseButton: Story = {
	args: { label: 'Inverse', variant: 'neutral', inverse: true },
	decorators: [inverseDecorator],
	parameters: {
		docs: {
			description: {
				story:
					'Inverse buttons are designed for dark backgrounds. Toggle dark mode or view on the dark background below.',
			},
		},
	},
};

export const InverseIconButton: Story = {
	args: {
		variant: 'icon',
		assistiveText: { icon: 'Settings' },
		iconCategory: 'utility',
		iconName: 'settings',
		iconVariant: 'border',
		inverse: true,
	},
	decorators: [inverseDecorator],
};

export const InverseIconWithHint: Story = {
	args: {
		variant: 'icon',
		assistiveText: { icon: 'More options' },
		iconCategory: 'utility',
		iconName: 'down',
		iconVariant: 'border',
		iconSize: 'small',
		hint: true,
		inverse: true,
	},
	decorators: [inverseDecorator],
};

export const OutlineBrandButton: Story = {
	args: { label: 'Outline Brand', variant: 'outline-brand' },
	decorators: [inverseDecorator],
};

// ============================================
// Special Variants
// ============================================

export const DropdownButton: Story = {
	args: {
		variant: 'icon',
		'aria-haspopup': true,
		assistiveText: { icon: 'More options' },
		iconCategory: 'utility',
		iconName: 'settings',
		iconVariant: 'more',
	},
};

export const LinkButton: Story = {
	args: { label: 'Link Style', variant: 'link' },
};

// ============================================
// With Custom Attributes
// ============================================

export const WithAriaLabel: Story = {
	args: { label: 'Submit', 'aria-label': 'Submit form', variant: 'brand' },
};

// `data-*` attributes pass through to the <button>. JSX accepts them; the
// props type has no index signature for them, so the story passes it in JSX.
export const WithDataAttribute: Story = {
	args: { label: 'Track Me', variant: 'neutral' },
	render: (args) => <Button {...args} data-analytics-id="button-123" />,
};

export const WithCustomId: Story = {
	args: { label: 'Custom ID', id: 'my-custom-button' },
};

// ============================================
// Site examples
// ============================================

export const BaseNeutral: Story = {
	render: () => <BaseNeutralExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(baseNeutralSource),
};

export const BrandDisabled: Story = {
	render: () => <BrandDisabledExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(brandDisabledSource),
};

export const ButtonIcons: Story = {
	render: () => <ButtonIconsExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(buttonIconsSource),
};
