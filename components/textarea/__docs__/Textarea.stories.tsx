import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { fn } from 'storybook/test';
import IconSettings from '../../icon-settings';
import Textarea from '../../textarea';
import { recipeParameters } from '../../../.storybook/recipe';
import DefaultExample from '../__examples__/default';
import defaultSource from '../__examples__/default?raw';
import DisabledExample from '../__examples__/disabled';
import disabledSource from '../__examples__/disabled?raw';
import ErrorExample from '../__examples__/error';
import errorSource from '../__examples__/error?raw';

const iconSettingsDecorator: Decorator = (Story) => (
	<div className="slds-p-around_medium">
		<IconSettings iconPath="/assets/icons">
			<Story />
		</IconSettings>
	</div>
);

const meta = {
	title: 'Components/Textarea',
	tags: ['controls'],
	component: Textarea,
	decorators: [iconSettingsDecorator],
	args: { value: '', onChange: fn(), onFocus: fn(), onBlur: fn() },
	argTypes: {
		onChange: { control: false },
		onFocus: { control: false },
		onBlur: { control: false },
	},
	// Textarea is controlled: a change updates the story's `value` arg.
	render: function Render(args) {
		const [, updateArgs] = useArgs();
		return (
			<Textarea
				{...args}
				onChange={(event, data) => {
					updateArgs({ value: data.value });
					args.onChange?.(event, data);
				}}
			/>
		);
	},
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

// ============================================
// Basic Textarea Variants
// ============================================

export const Standard: Story = {
	args: {
		id: 'textarea-standard',
		labels: { label: 'Textarea Label' },
		name: 'standard-textarea',
		placeholder: 'Placeholder Text',
	},
};

export const WithValue: Story = {
	args: {
		id: 'textarea-with-value',
		labels: { label: 'Textarea with Value' },
		name: 'textarea-value',
		value: 'This is some preset content in the textarea.',
	},
};

export const Disabled: Story = {
	args: {
		id: 'textarea-disabled',
		labels: { label: 'Disabled Textarea' },
		name: 'disabled-textarea',
		placeholder: 'This textarea is disabled',
		disabled: true,
	},
};

export const Required: Story = {
	args: {
		id: 'textarea-required',
		labels: { label: 'Required Textarea' },
		name: 'required-textarea',
		placeholder: 'This field is required',
		required: true,
	},
};

export const WithError: Story = {
	args: {
		id: 'textarea-error',
		hasError: true,
		labels: {
			label: 'Textarea with Error',
			error: 'This field is required and cannot be empty.',
		},
		name: 'error-textarea',
		placeholder: 'Please fix this error',
		required: true,
	},
};

export const WithMaxLength: Story = {
	args: {
		id: 'textarea-maxlength',
		labels: { label: 'Limited Characters' },
		name: 'maxlength-textarea',
		placeholder: 'Max 100 characters',
		maxLength: 100,
	},
};

export const WithRows: Story = {
	args: {
		id: 'textarea-rows',
		labels: { label: 'Tall Textarea' },
		name: 'rows-textarea',
		placeholder: 'This textarea shows five visible lines',
		rows: 5,
	},
};

export const AssistiveTextOnly: Story = {
	args: {
		id: 'textarea-assistive',
		assistiveText: { label: 'This label is only visible to screen readers' },
		name: 'assistive-textarea',
		placeholder: 'No visible label, but has assistive text',
	},
};

// ============================================
// Site examples
// ============================================

/** Default textarea example from documentation */
export const Default: Story = {
	render: () => <DefaultExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(defaultSource),
};

/** Disabled textarea example from documentation */
export const DisabledLLM: Story = {
	name: 'Disabled (LLM)',
	render: () => <DisabledExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(disabledSource),
};

/** Error state textarea from documentation */
export const Error: Story = {
	render: () => <ErrorExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(errorSource),
};
