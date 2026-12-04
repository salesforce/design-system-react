import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { fn } from 'storybook/test';
import IconSettings from '../../icon-settings';
import Radio from '../radio';
import RadioGroup from '../index';
import { recipeParameters } from '../../../.storybook/recipe';
import BaseExample from '../__examples__/base';
import baseSource from '../__examples__/base?raw';

// Decorators are typed constants: an inline one makes `satisfies Meta` infer
// `never` for union props.
const iconSettingsDecorator: Decorator = (Story) => (
	<div className="slds-p-around_medium">
		<IconSettings iconPath="/assets/icons">
			<Story />
		</IconSettings>
	</div>
);

const baseRadios = [
	<Radio
		key="1"
		labels={{ label: 'Option 1' }}
		value="option1"
		variant="base"
	/>,
	<Radio
		key="2"
		labels={{ label: 'Option 2' }}
		value="option2"
		variant="base"
	/>,
	<Radio
		key="3"
		labels={{ label: 'Option 3' }}
		value="option3"
		variant="base"
	/>,
];

const buttonGroupRadios = [
	<Radio
		key="1"
		labels={{ label: 'Option 1' }}
		value="option1"
		variant="button-group"
	/>,
	<Radio
		key="2"
		labels={{ label: 'Option 2' }}
		value="option2"
		variant="button-group"
	/>,
	<Radio
		key="3"
		labels={{ label: 'Option 3' }}
		value="option3"
		variant="button-group"
	/>,
];

const meta = {
	title: 'Components/RadioGroup',
	// The sidebar shows a Controls icon; recipe stories swap it for a code icon.
	tags: ['controls'],
	component: RadioGroup,
	args: {
		labels: { label: 'Select an option' },
		value: 'option1',
		onChange: fn(),
		variant: 'base',
		children: baseRadios,
	},
	// RadioGroup is controlled: a change updates the story's `value` arg.
	render: function Render(args) {
		const [, updateArgs] = useArgs();
		return (
			<RadioGroup
				{...args}
				onChange={(event, data) => {
					updateArgs({ value: data.value });
					args.onChange?.(event, data);
				}}
			/>
		);
	},
	decorators: [iconSettingsDecorator],
	argTypes: {
		children: { control: false },
		onChange: { control: false },
		variant: {
			control: { type: 'select' },
			options: ['base', 'button-group'],
		},
		required: { control: 'boolean' },
		disabled: { control: 'boolean' },
	},
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default radio group
export const Default: Story = {};

// Button group variant
export const ButtonGroupVariant: Story = {
	args: { variant: 'button-group', children: buttonGroupRadios },
};

// Required radio group
export const Required: Story = {
	args: { required: true },
};

// Disabled radio group
export const Disabled: Story = {
	args: { disabled: true },
};

// With error
export const WithError: Story = {
	args: {
		labels: {
			label: 'Select an option',
			error: 'This field is required',
		},
		value: null,
		variant: undefined,
		children: [
			<Radio key="1" labels={{ label: 'Option 1' }} value="option1" />,
			<Radio key="2" labels={{ label: 'Option 2' }} value="option2" />,
		],
	},
};

// With assistive text
export const WithAssistiveText: Story = {
	args: {
		assistiveText: { label: 'Choose your preferred option' },
	},
};

// ============================================
// Doc Site Examples
// ============================================

export const DocSiteBase: Story = {
	render: () => <BaseExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(baseSource),
};
