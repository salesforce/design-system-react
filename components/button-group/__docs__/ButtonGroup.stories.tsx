import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import IconSettings from '../../icon-settings';
import Button from '../../button';
import ButtonGroup from '../index';
import { recipeParameters } from '../../../.storybook/recipe';
import MoreIconExample from '../__examples__/more-icon';
import moreIconSource from '../__examples__/more-icon?raw';
import IconGroupExample from '../__examples__/icon-group';
import iconGroupSource from '../__examples__/icon-group?raw';
import ListVariantExample from '../__examples__/list-variant';
import listVariantSource from '../__examples__/list-variant?raw';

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
	title: 'Components/ButtonGroup',
	// The sidebar shows a Controls icon; recipe stories swap it for a code icon.
	tags: ['controls'],
	component: ButtonGroup,
	args: { children: [] },
	decorators: [iconSettingsDecorator],
	argTypes: {
		children: { control: false },
		variant: {
			control: { type: 'select' },
			options: [undefined, 'checkbox', 'list'],
		},
	},
} satisfies Meta<typeof ButtonGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default button group
export const Default: Story = {
	args: {
		children: [
			<Button key="refresh" label="Refresh" />,
			<Button key="edit" label="Edit" />,
			<Button key="save" label="Save" />,
		],
	},
};

// Button group with icon buttons
export const IconGroup: Story = {
	args: {
		children: [
			<Button
				key="chart"
				assistiveText={{ icon: 'Chart' }}
				iconCategory="utility"
				iconName="chart"
				iconVariant="border-filled"
				variant="icon"
			/>,
			<Button
				key="filter"
				assistiveText={{ icon: 'Filter' }}
				iconCategory="utility"
				iconName="filterList"
				iconVariant="border-filled"
				variant="icon"
			/>,
			<Button
				key="sort"
				assistiveText={{ icon: 'Sort' }}
				iconCategory="utility"
				iconName="sort"
				iconVariant="border-filled"
				variant="icon"
			/>,
		],
	},
};

// List variant
export const ListVariant: Story = {
	args: {
		variant: 'list',
		children: [
			<Button key="refresh" label="Refresh" />,
			<Button key="edit" label="Edit" />,
			<Button key="save" label="Save" />,
		],
	},
};

// With label
export const WithLabel: Story = {
	args: {
		labels: { label: 'My Button Group' },
		children: [
			<Button key="a" label="Option A" />,
			<Button key="b" label="Option B" />,
			<Button key="c" label="Option C" />,
		],
	},
};

// Mixed button types
export const MixedButtons: Story = {
	args: {
		children: [
			<Button key="neutral" label="Neutral" />,
			<Button key="brand" label="Brand" variant="brand" />,
			<Button
				key="more"
				assistiveText={{ icon: 'More' }}
				iconCategory="utility"
				iconName="down"
				iconVariant="border-filled"
				variant="icon"
			/>,
		],
	},
};

// Single button
export const SingleButton: Story = {
	args: {
		children: [<Button key="single" label="Single Button" />],
	},
};

// ============================================
// Site examples
// ============================================

export const WithMoreIcon: Story = {
	render: () => <MoreIconExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(moreIconSource),
};

export const IconGroupLLM: Story = {
	name: 'Icon Group (LLM)',
	render: () => <IconGroupExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(iconGroupSource),
};

export const ListVariantLLM: Story = {
	name: 'List Variant (LLM)',
	render: () => <ListVariantExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(listVariantSource),
};
