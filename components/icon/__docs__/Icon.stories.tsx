import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import Icon from '../index';
import IconSettings from '../../icon-settings';
import UNSAFE_DirectionSettings from '../../utilities/UNSAFE_direction';
import { recipeParameters } from '../../../.storybook/recipe';
import CategoriesExample from '../__examples__/categories';
import categoriesSource from '../__examples__/categories?raw';
import ColorsExample from '../__examples__/colors';
import colorsSource from '../__examples__/colors?raw';
import ProductThemesExample from '../__examples__/product-themes';
import productThemesSource from '../__examples__/product-themes?raw';
import SizesExample from '../__examples__/sizes';
import sizesSource from '../__examples__/sizes?raw';

// Decorators are typed constants: an inline one makes `satisfies Meta` infer
// `never` for union props.
const iconSettingsDecorator: Decorator = (Story) => (
	<div className="slds-p-around_medium">
		<IconSettings iconPath="/assets/icons">
			<Story />
		</IconSettings>
	</div>
);

const rtlDecorator: Decorator = (Story) => (
	<UNSAFE_DirectionSettings.Provider value="rtl">
		<div dir="rtl">
			<Story />
		</div>
	</UNSAFE_DirectionSettings.Provider>
);

const goldenrodDecorator: Decorator = (Story) => (
	<div style={{ backgroundColor: 'goldenrod', padding: '10px' }}>
		<Story />
	</div>
);

const download = {
	viewBox: '0 0 52 52',
	xmlns: 'http://www.w3.org/2000/svg',
	g: {
		path: [
			{
				d: 'M48.5 31h-3c-.8 0-1.5.7-1.5 1.5v10c0 .8-.7 1.5-1.5 1.5h-33c-.8 0-1.5-.7-1.5-1.5v-10c0-.8-.7-1.5-1.5-1.5h-3c-.8 0-1.5.7-1.5 1.5V46c0 2.2 1.8 4 4 4h40c2.2 0 4-1.8 4-4V32.5c0-.8-.7-1.5-1.5-1.5z',
			},
			{
				d: 'M25 37.6c.6.6 1.5.6 2.1 0l13.5-13.5c.6-.6.6-1.5 0-2.1l-2.1-2.1c-.6-.6-1.5-.6-2.1 0l-5.6 5.6c-.6.6-1.7.2-1.7-.7V3.5C29 2.7 28.2 2 27.5 2h-3c-.8 0-1.5.7-1.5 1.5v21.2c0 .9-1.1 1.3-1.7.7l-5.6-5.6c-.6-.6-1.5-.6-2.1 0L11.5 22c-.6.6-.6 1.5 0 2.1L25 37.6z',
			},
		],
	},
};

const meta = {
	title: 'Components/Icon',
	// The sidebar shows a Controls icon; recipe stories swap it for a code icon.
	tags: ['controls'],
	component: Icon,
	decorators: [iconSettingsDecorator],
	argTypes: {
		category: {
			control: 'select',
			options: ['standard', 'utility', 'action', 'doctype', 'custom'],
		},
		colorVariant: {
			control: 'select',
			options: ['base', 'default', 'error', 'light', 'warning', 'success'],
		},
		size: {
			control: 'select',
			options: ['xx-small', 'x-small', 'small', 'medium', 'large'],
		},
		icon: { control: false },
	},
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const CategoryStandard: Story = {
	name: 'Category: Standard',
	args: {
		assistiveText: { label: 'Description of icon' },
		category: 'standard',
		name: 'branch_merge',
		title: 'description of icon',
	},
};

export const CategoryStandardRightToLeftRTL: Story = {
	name: 'Category: Standard - Right to Left (RTL)',
	args: {
		assistiveText: { label: 'Description of icon' },
		category: 'standard',
		name: 'branch_merge',
		title: 'description of icon',
	},
	decorators: [rtlDecorator],
};

export const CategoryUtility: Story = {
	name: 'Category: Utility',
	args: {
		assistiveText: { label: 'Description of icon' },
		category: 'utility',
		colorVariant: 'default',
		name: 'announcement',
		size: 'small',
		title: 'description of icon when needed',
	},
};

export const CategoryAction: Story = {
	name: 'Category: Action',
	args: {
		assistiveText: { label: 'Description of icon' },
		category: 'action',
		name: 'description',
		size: 'small',
	},
};

export const CategoryDoctype: Story = {
	name: 'Category: Doctype',
	args: {
		assistiveText: { label: 'Description of icon' },
		category: 'doctype',
		name: 'xml',
	},
};

export const CategoryCustom: Story = {
	name: 'Category: Custom',
	args: {
		assistiveText: { label: 'Description of icon' },
		category: 'custom',
		name: 'custom5',
		title: 'description of icon when needed',
	},
};

export const CategoryExternalPath: Story = {
	name: 'Category: External Path',
	args: {
		assistiveText: { label: 'We got news!' },
		inverse: true,
		path: '/assets/icons/utility-sprite/svg/symbols.svg#announcement',
		size: 'medium',
	},
};

export const SizeXSmall: Story = {
	name: 'Size: X-Small',
	args: {
		assistiveText: { label: 'Description of icon' },
		category: 'utility',
		name: 'warning',
		size: 'x-small',
	},
};

export const SizeSmall: Story = {
	name: 'Size: Small',
	args: {
		assistiveText: { label: 'Description of icon' },
		category: 'standard',
		name: 'case',
		size: 'small',
	},
};

export const SizeMediumDefault: Story = {
	name: 'Size: Medium (default)',
	args: {
		assistiveText: { label: 'Description of icon' },
		category: 'standard',
		name: 'case',
	},
};

export const SizeLarge: Story = {
	name: 'Size: Large',
	args: {
		assistiveText: { label: 'Description of icon' },
		category: 'standard',
		name: 'case',
		size: 'large',
	},
};

export const ColorBase1: Story = {
	name: 'Color: Base',
	args: {
		assistiveText: { label: 'Description of icon' },
		category: 'utility',
		name: 'announcement',
		title: 'description of icon when needed',
		inverse: true,
	},
	decorators: [goldenrodDecorator],
};

export const ColorDefault1: Story = {
	name: 'Color: Default',
	args: {
		assistiveText: { label: 'Description of icon' },
		category: 'utility',
		name: 'announcement',
		title: 'This is a title',
	},
};

export const ColorSuccess1: Story = {
	name: 'Color: Success',
	args: {
		assistiveText: { label: 'Description of icon' },
		category: 'utility',
		colorVariant: 'success',
		name: 'announcement',
		title: 'description of icon',
	},
};

export const ColorError1: Story = {
	name: 'Color: Error',
	args: {
		assistiveText: { label: 'Description of icon' },
		category: 'utility',
		colorVariant: 'error',
		name: 'announcement',
		title: 'description of icon',
	},
};

export const ColorWarning1: Story = {
	name: 'Color: Warning',
	args: {
		assistiveText: { label: 'Description of icon' },
		category: 'utility',
		colorVariant: 'warning',
		name: 'announcement',
		title: 'description of icon',
	},
};

export const ColorLight1: Story = {
	name: 'Color: Light',
	args: {
		assistiveText: { label: 'Description of icon' },
		category: 'utility',
		colorVariant: 'light',
		name: 'announcement',
		title: 'description of icon',
	},
};

export const BaseStandardCustomStyles: Story = {
	name: 'Base: Standard (custom styles)',
	args: {
		assistiveText: { label: 'Account' },
		category: 'standard',
		name: 'account',
		style: { backgroundColor: '#aceace', fill: 'orangered' },
		title: 'This is a title',
	},
};

export const BaseImported: Story = {
	name: 'Base: Imported',
	args: {
		assistiveText: { label: 'Download' },
		category: 'utility',
		icon: download,
	},
};

export const ProductThemes1: Story = {
	name: 'Product Themes',
	render: () => <ProductThemesExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(productThemesSource),
};

// ============================================
// Doc Site Examples
// ============================================

export const DocsSiteCategories: Story = {
	name: 'Docs site Categories',
	render: () => <CategoriesExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(categoriesSource),
};

export const DocsSiteColors: Story = {
	name: 'Docs site Colors',
	render: () => <ColorsExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(colorsSource),
};

export const DocsSiteSizes: Story = {
	name: 'Docs site Sizes',
	render: () => <SizesExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(sizesSource),
};
