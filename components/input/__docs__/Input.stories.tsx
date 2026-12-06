/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { fn } from 'storybook/test';

import Input from '../index';
import InputIcon from '../../icon/input-icon/index';
import IconSettings from '../../icon-settings';
import Tooltip from '../../tooltip';
import { recipeParameters } from '../../../.storybook/recipe';
import ControlledExample from '../__examples__/controlled';
import controlledSource from '../__examples__/controlled?raw';
import InputTypesExample from '../__examples__/input-types';
import inputTypesSource from '../__examples__/input-types?raw';
import DefaultExample from '../__examples__/default';
import defaultSource from '../__examples__/default?raw';
import IconsExample from '../__examples__/icons';
import iconsSource from '../__examples__/icons?raw';
import ErrorExample from '../__examples__/error';
import errorSource from '../__examples__/error?raw';
import InactiveInputsExample from '../__examples__/inactive-inputs';
import inactiveInputsSource from '../__examples__/inactive-inputs?raw';
import InlineHelpExample from '../__examples__/inline-help';
import inlineHelpSource from '../__examples__/inline-help?raw';
import FieldLevelHelpExample from '../__examples__/field-level-help';
import fieldLevelHelpSource from '../__examples__/field-level-help?raw';
import CounterInputExample from '../__examples__/counter-input';
import counterInputSource from '../__examples__/counter-input?raw';

// Decorators are typed constants: an inline one makes `satisfies Meta` infer
// `never` for union props.
const iconSettingsDecorator: Decorator = (Story) => (
	<IconSettings iconPath="/assets/icons">
		<div className="slds-p-around_medium">
			<Story />
		</div>
	</IconSettings>
);

const meta = {
	title: 'Components/Input',
	// The sidebar shows a Controls icon; recipe stories swap it for a code icon.
	tags: ['controls'],
	component: Input,
	decorators: [iconSettingsDecorator],
	args: { onChange: fn() },
	argTypes: {
		onChange: { control: false },
		variant: {
			control: 'select',
			options: ['base', 'counter'],
		},
		type: {
			control: 'select',
			options: [
				'text',
				'password',
				'email',
				'url',
				'tel',
				'number',
				'search',
				'date',
				'datetime-local',
				'time',
			],
		},
		disabled: {
			control: 'boolean',
		},
		readOnly: {
			control: 'boolean',
		},
		required: {
			control: 'boolean',
		},
		isStatic: {
			control: 'boolean',
		},
	},
	// `value` is controlled: a change updates the story's `value` arg.
	render: function Render(args) {
		const [, updateArgs] = useArgs();
		return (
			<Input
				{...args}
				onChange={(event, data) => {
					updateArgs({ value: data.value });
					args.onChange?.(event, data);
				}}
			/>
		);
	},
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

// Base input
export const Base: Story = {
	args: {
		id: 'base-input',
		label: 'Input Label',
		placeholder: 'Enter text...',
	},
};

// With assistive text (hidden label)
export const AssistiveTextLabel: Story = {
	args: {
		id: 'assistive-label-input',
		assistiveText: { label: 'Hidden label for screen readers' },
		placeholder: 'Input with hidden label',
	},
};

// With error state
export const ErrorState: Story = {
	args: {
		id: 'error-input',
		label: 'Email',
		placeholder: 'Enter email',
		required: true,
		errorText: 'Please enter a valid email address.',
	},
};

// With inline help text
export const InlineHelp: Story = {
	args: {
		id: 'inline-help-input',
		label: 'Username',
		placeholder: 'Enter username',
		inlineHelpText: 'Username must be at least 3 characters.',
	},
};

// With left icon
export const WithLeftIcon: Story = {
	args: {
		id: 'left-icon-input',
		label: 'Search',
		placeholder: 'Search...',
		iconLeft: <InputIcon name="search" category="utility" />,
	},
};

// With right icon
export const WithRightIcon: Story = {
	args: {
		id: 'right-icon-input',
		label: 'Input with Icon',
		placeholder: 'Enter text...',
		iconRight: <InputIcon name="clear" category="utility" />,
	},
};

// With clickable icons
export const WithClickableIcons: Story = {
	args: {
		id: 'clickable-icons-input',
		label: 'Search',
		placeholder: 'Search...',
		iconLeft: (
			<InputIcon
				name="search"
				category="utility"
				onClick={() => undefined}
				assistiveText={{ icon: 'Search' }}
			/>
		),
		iconRight: (
			<InputIcon
				name="clear"
				category="utility"
				onClick={() => undefined}
				assistiveText={{ icon: 'Clear' }}
			/>
		),
	},
};

// With loading spinner
export const WithSpinner: Story = {
	args: {
		id: 'spinner-input',
		label: 'Loading Input',
		placeholder: 'Loading...',
		hasSpinner: true,
		iconLeft: <InputIcon name="search" category="utility" />,
		assistiveText: { spinner: 'Loading results' },
	},
};

// Fixed text input
export const FixedText: Story = {
	args: {
		id: 'fixed-text-input',
		label: 'Price',
		placeholder: '0.00',
		fixedTextLeft: '$',
	},
};

// Read only input
export const ReadOnly: Story = {
	args: {
		id: 'readonly-input',
		label: 'Read Only',
		value: 'This value cannot be edited',
		readOnly: true,
	},
};

// Disabled input
export const Disabled: Story = {
	args: {
		id: 'disabled-input',
		label: 'Disabled Input',
		value: 'Disabled value',
		disabled: true,
	},
};

// Static input
export const Static: Story = {
	args: {
		id: 'static-input',
		label: 'Static Value',
		value: 'This is displayed as static text',
		isStatic: true,
	},
};

// Counter variant
export const Counter: Story = {
	args: {
		id: 'counter-input',
		label: 'Quantity',
		variant: 'counter',
		value: '5',
		minValue: 0,
		maxValue: 10,
		step: 1,
	},
};

// Counter with decimal step
export const CounterDecimal: Story = {
	args: {
		id: 'counter-decimal-input',
		label: 'Amount',
		variant: 'counter',
		value: '1.5',
		minValue: 0,
		maxValue: 5,
		step: 0.5,
	},
};

// Counter static display
export const CounterStatic: Story = {
	args: {
		id: 'counter-static-input',
		label: 'Items',
		variant: 'counter',
		value: '7',
		isStatic: true,
	},
};

// With field level help tooltip
export const FieldLevelHelp: Story = {
	args: {
		id: 'field-level-help-input',
		label: 'API Key',
		placeholder: 'Enter your API key',
		fieldLevelHelpTooltip: (
			<Tooltip
				id="field-level-help-tooltip"
				align="top left"
				content="Your API key can be found in Settings > Developer > API Keys."
			/>
		),
	},
};

// Custom styling
export const CustomStyling: Story = {
	args: {
		id: 'custom-style-input',
		label: 'Custom Styled Input',
		placeholder: 'Enter text...',
		autoComplete: 'off',
		styleInput: {
			backgroundColor: '#f4f6f9',
			borderRadius: '8px',
		},
		styleContainer: {
			maxWidth: '300px',
		},
	},
};

// Controlled input example
export const Controlled: Story = {
	render: () => <ControlledExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(controlledSource),
};

// Multiple input types showcase
export const InputTypes: Story = {
	render: () => <InputTypesExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(inputTypesSource),
};

// ============================================
// Site examples
// ============================================

export const Default: Story = {
	render: () => <DefaultExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(defaultSource),
};

export const Icons: Story = {
	render: () => <IconsExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(iconsSource),
};

export const Error: Story = {
	render: () => <ErrorExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(errorSource),
};

export const InactiveInputs: Story = {
	render: () => <InactiveInputsExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(inactiveInputsSource),
};

export const InlineHelpLLM: Story = {
	name: 'Inline Help (LLM)',
	render: () => <InlineHelpExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(inlineHelpSource),
};

export const FieldLevelHelpLLM: Story = {
	name: 'Field Level Help (LLM)',
	render: () => <FieldLevelHelpExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(fieldLevelHelpSource),
};

export const CounterInput: Story = {
	render: () => <CounterInputExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(counterInputSource),
};
