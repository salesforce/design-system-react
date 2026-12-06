import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { fn } from 'storybook/test';
import IconSettings from '../../icon-settings';
import Radio from '../index';
import { recipeParameters } from '../../../.storybook/recipe';
import DefaultExample from '../__examples__/default';
import defaultSource from '../__examples__/default?raw';
import DisabledExample from '../__examples__/disabled';
import disabledSource from '../__examples__/disabled?raw';
import RadioGroupExample from '../__examples__/radio-group';
import radioGroupSource from '../__examples__/radio-group?raw';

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
	title: 'Components/Radio',
	// The sidebar shows a Controls icon; recipe stories swap it for a code icon.
	tags: ['controls'],
	component: Radio,
	args: { checked: false, onChange: fn() },
	// Radio is controlled: a change updates the story's `checked` arg.
	render: function Render(args) {
		const [, updateArgs] = useArgs();
		return (
			<Radio
				{...args}
				onChange={(event, data) => {
					updateArgs({ checked: data.checked });
					args.onChange?.(event, data);
				}}
			/>
		);
	},
	decorators: [iconSettingsDecorator],
	argTypes: {
		onChange: { control: false },
		variant: {
			control: { type: 'select' },
			options: ['base', 'button-group', 'visual-picker'],
		},
		disabled: { control: 'boolean' },
		checked: { control: 'boolean' },
	},
} satisfies Meta<typeof Radio>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default radio
export const Default: Story = {
	args: {
		labels: { label: 'Radio Option' },
		name: 'default-radio',
	},
};

// Radio group example
export const RadioGroup: Story = {
	render: () => <RadioGroupExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(radioGroupSource),
};

// Disabled radio
export const Disabled: Story = {
	args: {
		labels: { label: 'Disabled Option' },
		name: 'disabled-radio',
		disabled: true,
	},
};

// Checked radio
export const Checked: Story = {
	args: {
		labels: { label: 'Checked Option' },
		name: 'checked-radio',
		checked: true,
	},
};

// With assistive text
export const WithAssistiveText: Story = {
	args: {
		labels: { label: 'Visible Label' },
		assistiveText: { label: 'Additional context for screen readers' },
		name: 'assistive-radio',
	},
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

export const DisabledLLM: Story = {
	name: 'Disabled (LLM)',
	render: () => <DisabledExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(disabledSource),
};
