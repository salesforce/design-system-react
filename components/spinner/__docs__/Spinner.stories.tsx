import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import Spinner from '../index';
import IconSettings from '../../icon-settings';
import { recipeParameters } from '../../../.storybook/recipe';
import AllSizesExample from '../__examples__/all-sizes';
import allSizesSource from '../__examples__/all-sizes?raw';
import DefaultExample from '../__examples__/default';
import defaultSource from '../__examples__/default?raw';

// Reusable decorator for inverse backgrounds
const inverseDecorator: Decorator = (Story) => (
	<div
		style={{
			backgroundColor: 'var(--slds-g-color-neutral-base-10, #16325c)',
			position: 'relative',
			width: '100%',
			height: '100px',
		}}
	>
		<Story />
	</div>
);

// Decorator for inline spinners
const inlineDecorator: Decorator = (Story) => (
	<div className="slds-align_absolute-center" style={{ height: '4rem' }}>
		<Story />
	</div>
);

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
	title: 'Components/Spinner',
	// The sidebar shows a Controls icon; recipe stories swap it for a code icon.
	tags: ['controls'],
	component: Spinner,
	decorators: [iconSettingsDecorator],
	argTypes: {
		size: {
			control: 'select',
			options: ['xx-small', 'x-small', 'small', 'medium', 'large'],
		},
		variant: {
			control: 'radio',
			options: ['base', 'brand', 'inverse'],
		},
		hasContainer: {
			control: 'boolean',
		},
		isDelayed: {
			control: 'boolean',
		},
		placement: {
			control: 'radio',
			options: ['container', 'inline', 'input'],
		},
	},
} satisfies Meta<typeof Spinner>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default medium spinner
 */
export const Default: Story = {
	args: {
		size: 'medium',
		variant: 'base',
	},
};

// ============================================
// Size Variants
// ============================================

/**
 * Extra extra small spinner (xx-small)
 */
export const SizeXxSmall: Story = {
	args: {
		size: 'xx-small',
		variant: 'base',
		assistiveText: { label: 'Loading...' },
	},
};

/**
 * Extra small spinner (x-small)
 */
export const SizeXSmall: Story = {
	args: {
		size: 'x-small',
		variant: 'base',
	},
};

/**
 * Small spinner
 */
export const SizeSmall: Story = {
	args: {
		size: 'small',
		variant: 'base',
	},
};

/**
 * Medium spinner
 */
export const SizeMedium: Story = {
	args: {
		size: 'medium',
		variant: 'base',
	},
};

/**
 * Large spinner
 */
export const SizeLarge: Story = {
	args: {
		size: 'large',
		variant: 'base',
	},
};

// ============================================
// Brand Variant
// ============================================

/**
 * Brand variant - xx-small
 */
export const BrandXxSmall: Story = {
	args: {
		size: 'xx-small',
		variant: 'brand',
	},
};

/**
 * Brand variant - medium
 */
export const BrandMedium: Story = {
	args: {
		size: 'medium',
		variant: 'brand',
	},
};

/**
 * Brand variant - large
 */
export const BrandLarge: Story = {
	args: {
		size: 'large',
		variant: 'brand',
		className: 'my-custom-classname',
	},
};

// ============================================
// Inverse Variant (for dark backgrounds)
// ============================================

/**
 * Inverse variant for dark backgrounds
 */
export const InverseMedium: Story = {
	args: {
		size: 'medium',
		variant: 'inverse',
	},
	decorators: [inverseDecorator],
};

/**
 * Inverse large variant
 */
export const InverseLarge: Story = {
	args: {
		size: 'large',
		variant: 'inverse',
	},
	decorators: [inverseDecorator],
};

// ============================================
// Special Options
// ============================================

/**
 * Spinner with 300ms delay
 */
export const WithDelay: Story = {
	args: {
		size: 'large',
		variant: 'base',
		isDelayed: true,
	},
};

/**
 * Inline spinner (no container)
 */
export const InlineSpinner: Story = {
	args: {
		placement: 'inline',
		hasContainer: false,
	},
	decorators: [inlineDecorator],
};

/**
 * Spinner without container
 */
export const NoContainer: Story = {
	args: {
		hasContainer: false,
	},
	decorators: [inlineDecorator],
};

/**
 * All sizes comparison
 */
export const AllSizes: Story = {
	render: () => <AllSizesExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(allSizesSource),
};

// ============================================
// Site examples
// ============================================

export const DefaultLLM: Story = {
	name: 'Default (LLM)',
	render: () => <DefaultExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(defaultSource),
};
