import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { fn } from 'storybook/test';
import IconSettings from '../../icon-settings';
import Slider from '../';
import { recipeParameters } from '../../../.storybook/recipe';
import SizesStackedExample from '../__examples__/sizes-stacked';
import sizesStackedSource from '../__examples__/sizes-stacked?raw';
import BaseExample from '../__examples__/base';
import baseSource from '../__examples__/base?raw';
import DisabledExample from '../__examples__/disabled';
import disabledSource from '../__examples__/disabled?raw';
import ErrorExample from '../__examples__/error';
import errorSource from '../__examples__/error?raw';
import SizesExample from '../__examples__/sizes';
import sizesSource from '../__examples__/sizes?raw';
import VerticalExample from '../__examples__/vertical';
import verticalSource from '../__examples__/vertical?raw';

const iconSettingsDecorator: Decorator = (Story) => (
	<div className="slds-p-around_medium" style={{ maxWidth: '400px' }}>
		<IconSettings iconPath="/assets/icons">
			<Story />
		</IconSettings>
	</div>
);

const verticalDecorator: Decorator = (Story) => (
	<div style={{ height: '200px' }}>
		<Story />
	</div>
);

const meta = {
	title: 'Components/Slider',
	tags: ['controls'],
	component: Slider,
	decorators: [iconSettingsDecorator],
	args: { value: 50, onChange: fn() },
	argTypes: {
		value: { control: { type: 'range', min: 0, max: 100, step: 1 } },
		min: { control: 'number' },
		max: { control: 'number' },
		step: { control: 'number' },
		disabled: { control: 'boolean' },
		vertical: { control: 'boolean' },
		size: {
			control: { type: 'select' },
			options: ['x-small', 'small', 'medium', 'large'],
		},
		onChange: { control: false },
	},
	// Slider is controlled: a change updates the story's `value` arg.
	render: function Render(args) {
		const [, updateArgs] = useArgs();
		return (
			<Slider
				{...args}
				onChange={(event, data) => {
					updateArgs({ value: data.value });
					args.onChange?.(event, data);
				}}
			/>
		);
	},
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default slider
export const Default: Story = {
	args: {
		labels: { label: 'Slider Label' },
		value: 50,
	},
};

// Slider with custom range
export const CustomRange: Story = {
	args: {
		labels: { label: 'Custom Range' },
		value: 25,
		min: 0,
		max: 50,
	},
};

// Slider with step
export const WithStep: Story = {
	args: {
		labels: { label: 'Step of 10' },
		value: 30,
		step: 10,
	},
};

// Disabled slider
export const Disabled: Story = {
	args: {
		labels: { label: 'Disabled Slider' },
		value: 60,
		disabled: true,
	},
};

// Slider with error
export const WithError: Story = {
	args: {
		id: 'slider-with-error',
		hasError: true,
		labels: {
			label: 'Slider with Error',
			error: 'Value exceeds the recommended limit.',
		},
		value: 80,
	},
};

// Vertical slider
export const Vertical: Story = {
	args: {
		labels: { label: 'Vertical Slider' },
		value: 50,
		vertical: true,
	},
	decorators: [verticalDecorator],
};

// Different sizes
export const Sizes: Story = {
	render: () => <SizesStackedExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(sizesStackedSource),
};

// ============================================
// Site examples
// ============================================

export const Base: Story = {
	render: () => <BaseExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(baseSource),
};

export const DisabledLLM: Story = {
	name: 'Disabled (LLM)',
	render: () => <DisabledExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(disabledSource),
};

export const Error: Story = {
	render: () => <ErrorExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(errorSource),
};

export const SizesLLM: Story = {
	name: 'Sizes (LLM)',
	render: () => <SizesExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(sizesSource),
};

export const VerticalLLM: Story = {
	name: 'Vertical (LLM)',
	render: () => <VerticalExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(verticalSource),
};
