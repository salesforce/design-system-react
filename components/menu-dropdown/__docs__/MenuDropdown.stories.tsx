import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

import MenuDropdown, { type MenuDropdownOption } from '../index';
import IconSettings from '../../icon-settings';
import Button from '../../button';
import Tooltip from '../../tooltip';
// eslint-disable-next-line camelcase
import UNSAFE_DirectionSettings from '../../utilities/UNSAFE_direction';
import { recipeParameters } from '../../../.storybook/recipe';
import WithCheckmarkExample from '../__examples__/with-checkmark';
import withCheckmarkSource from '../__examples__/with-checkmark?raw';
import MultipleSelectionExample from '../__examples__/multiple-selection';
import multipleSelectionSource from '../__examples__/multiple-selection?raw';
import WithNubbinsExample from '../__examples__/with-nubbins';
import withNubbinsSource from '../__examples__/with-nubbins?raw';
import InverseIconVariantsExample from '../__examples__/inverse-icon-variants';
import inverseIconVariantsSource from '../__examples__/inverse-icon-variants?raw';
import IconSizesExample from '../__examples__/icon-sizes';
import iconSizesSource from '../__examples__/icon-sizes?raw';
import ControlledExample from '../__examples__/controlled';
import controlledSource from '../__examples__/controlled?raw';
import DefaultExample from '../__examples__/default';
import defaultSource from '../__examples__/default?raw';
import DefaultIconLabelExample from '../__examples__/default-icon-label';
import defaultIconLabelSource from '../__examples__/default-icon-label?raw';
import SubHeadingExample from '../__examples__/sub-heading';
import subHeadingSource from '../__examples__/sub-heading?raw';
import CustomTriggerExample from '../__examples__/custom-trigger';
import customTriggerSource from '../__examples__/custom-trigger?raw';
import CheckmarkExample from '../__examples__/checkmark';
import checkmarkSource from '../__examples__/checkmark?raw';

const options: MenuDropdownOption[] = [
	{
		className: 'custom-li-class',
		divider: 'bottom',
		label: 'A Header',
		type: 'header',
	},
	{ disabled: true, label: 'An option that is Super Super Long', value: 'A0' },
	{ label: 'Custom Class', className: 'custom-item-class', value: 'classssss' },
	{
		href: 'http://sfdc.co/',
		id: 'custom-li-id',
		label: 'Has a value',
		leftIcon: {
			name: 'settings',
			category: 'utility',
		},
		rightIcon: {
			name: 'settings',
			category: 'utility',
		},
		type: 'item',
		value: 'B0',
	},
	{
		type: 'divider',
	},
	{ label: 'C Option', value: 'C0' },
	{ label: 'D Option', value: 'D0' },
	{ label: 'E Option', value: 'E0' },
	{ label: 'A1 Option', value: 'A1' },
	{ label: 'B2 Option', value: 'B1' },
	{ label: 'C2 Option', value: 'C1' },
	{ label: 'D2 Option', value: 'D1' },
	{ label: 'E2 Option Super Super Long', value: 'E1' },
];

// Decorators are typed constants: an inline one makes `satisfies Meta` infer
// `never` for union props.
const iconSettingsDecorator: Decorator = (Story) => (
	<div className="slds-p-around_medium slds-text-align_center">
		<IconSettings iconPath="/assets/icons">
			<Story />
		</IconSettings>
	</div>
);

const darkBackgroundDecorator: Decorator = (Story) => (
	<div className="slds-p-around_medium" style={{ backgroundColor: '#16325c' }}>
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

const meta = {
	title: 'Components/MenuDropdown',
	// The sidebar shows a Controls icon; recipe stories swap it for a code icon.
	tags: ['controls'],
	component: MenuDropdown,
	decorators: [iconSettingsDecorator],
	args: { onSelect: fn() },
	parameters: {
		docs: {
			description: {
				component:
					'The MenuDropdown component is a variant of the Lightning Design System Menu component. It provides a dropdown menu triggered by a button.',
			},
		},
	},
	argTypes: {
		align: {
			control: 'select',
			options: ['center', 'left', 'right'],
			description:
				'Aligns the menu center, right, or left respective to the trigger',
		},
		buttonVariant: {
			control: 'select',
			options: ['base', 'neutral', 'brand', 'destructive', 'icon'],
		},
		iconSize: {
			control: 'select',
			options: ['xx-small', 'x-small', 'small', 'medium', 'large'],
		},
		iconVariant: {
			control: 'select',
			options: [
				'bare',
				'bare-inverse',
				'container',
				'border',
				'border-filled',
				'border-inverse',
				'more',
			],
		},
		openOn: {
			control: 'select',
			options: ['click', 'hover', 'hybrid'],
		},
		width: {
			control: 'select',
			options: ['xx-small', 'x-small', 'small', 'medium', 'large'],
		},
		onSelect: { control: false },
	},
} satisfies Meta<typeof MenuDropdown>;

export default meta;
type Story = StoryObj<typeof meta>;
// Recipes render an `__examples__` file and set no args.
type RecipeStory = StoryObj<typeof MenuDropdown>;

// Base story
export const Base: Story = {
	args: {
		align: 'right',
		id: 'base-dropdown',
		label: 'Dropdown Click',
		options,
	},
};

// Center aligned
export const CenterAligned: Story = {
	args: {
		align: 'center',
		id: 'center-dropdown',
		label: 'Center Aligned',
		options,
	},
};

// With icon
export const WithIcon: Story = {
	args: {
		align: 'right',
		id: 'icon-dropdown',
		label: 'Dropdown with Icon',
		iconCategory: 'utility',
		iconName: 'down',
		iconPosition: 'right',
		options,
	},
};

// Hover trigger
export const HoverTrigger: Story = {
	args: {
		assistiveText: { icon: 'Icon More large' },
		buttonVariant: 'icon',
		iconCategory: 'utility',
		iconName: 'settings',
		iconVariant: 'more',
		id: 'hover-dropdown',
		openOn: 'hover',
		options,
	},
};

// With checkmark
export const WithCheckmark: RecipeStory = {
	render: () => <WithCheckmarkExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(withCheckmarkSource),
};

// Multiple selection
export const MultipleSelection: RecipeStory = {
	render: () => <MultipleSelectionExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(multipleSelectionSource),
};

// Custom trigger
export const CustomTrigger: Story = {
	args: {
		id: 'custom-trigger-dropdown',
		options,
		trigger: (
			<Button
				assistiveText={{ icon: 'Custom Dropdown Trigger' }}
				iconCategory="utility"
				iconName="settings"
			/>
		),
	},
	argTypes: { trigger: { control: false } },
};

// Inline (relative position)
export const RenderInline: Story = {
	args: {
		align: 'right',
		id: 'inline-dropdown',
		label: 'Inline Dropdown',
		menuPosition: 'relative',
		options,
	},
};

// Menu items with tooltips. `tooltipMenuItem` is the Tooltip template; an
// option's `tooltipContent` opts that item in.
export const WithTooltips: Story = {
	args: {
		align: 'right',
		id: 'tooltips-dropdown',
		isOpen: true,
		label: 'Dropdown with Tooltips',
		menuPosition: 'relative',
		options: [
			{ label: 'Menu Item One', value: 'A0' },
			{
				label: 'Menu Item Two',
				value: 'B0',
				tooltipContent: 'Just a friendly tooltip',
			},
			{ label: 'Menu Item Three', value: 'C0' },
		],
		tooltipMenuItem: <Tooltip />,
	},
	argTypes: { tooltipMenuItem: { control: false } },
};

// With nubbins
export const WithNubbins: RecipeStory = {
	render: () => <WithNubbinsExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(withNubbinsSource),
};

// Inverse icon variants, for icon buttons on dark backgrounds
export const InverseIconVariants: RecipeStory = {
	decorators: [darkBackgroundDecorator],
	render: () => <InverseIconVariantsExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(inverseIconVariantsSource),
};

// Icon sizes. `xx-small` sizes the button container, so it needs an `iconVariant`.
export const IconSizes: RecipeStory = {
	render: () => <IconSizesExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(iconSizesSource),
};

// Right-to-left
export const RightToLeft: Story = {
	args: {
		align: 'right',
		id: 'rtl-dropdown',
		label: 'RTL Dropdown',
		iconCategory: 'utility',
		iconName: 'down',
		iconPosition: 'right',
		options,
	},
	decorators: [rtlDecorator],
};

// Controlled dropdown
export const Controlled: RecipeStory = {
	render: () => <ControlledExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(controlledSource),
};

// Icon button variant
export const IconButton: Story = {
	args: {
		assistiveText: { icon: 'More Options' },
		buttonVariant: 'icon',
		iconCategory: 'utility',
		iconName: 'down',
		iconVariant: 'border-filled',
		id: 'icon-button-dropdown',
		options,
	},
};

// Inverse variant
export const Inverse: Story = {
	args: {
		id: 'inverse-dropdown',
		inverse: true,
		buttonInverse: true,
		label: 'Inverse Dropdown',
		options,
	},
	decorators: [darkBackgroundDecorator],
};

// ============================================
// Doc Site Examples
// ============================================

export const DocSiteDefault: RecipeStory = {
	render: () => <DefaultExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(defaultSource),
};

export const DocSiteDefaultIconLabel: RecipeStory = {
	render: () => <DefaultIconLabelExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(defaultIconLabelSource),
};

export const DocSiteSubHeading: RecipeStory = {
	render: () => <SubHeadingExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(subHeadingSource),
};

export const DocSiteCustomTrigger: RecipeStory = {
	render: () => <CustomTriggerExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(customTriggerSource),
};

export const DocSiteCheckmark: RecipeStory = {
	render: () => <CheckmarkExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(checkmarkSource),
};
