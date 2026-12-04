import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { fn } from 'storybook/test';
import IconSettings from '../../icon-settings';
import Checkbox from '../../checkbox';
import { recipeParameters } from '../../../.storybook/recipe';
import ButtonGroupExample from '../__examples__/button-group';
import buttonGroupSource from '../__examples__/button-group?raw';
import DefaultExample from '../__examples__/default';
import defaultSource from '../__examples__/default?raw';
import ErrorExample from '../__examples__/error';
import errorSource from '../__examples__/error?raw';
import GroupedWithTristateExample from '../__examples__/grouped-with-tristate';
import groupedWithTristateSource from '../__examples__/grouped-with-tristate?raw';
import IndeterminateExample from '../__examples__/indeterminate';
import indeterminateSource from '../__examples__/indeterminate?raw';
import ToggleExample from '../__examples__/toggle';
import toggleSource from '../__examples__/toggle?raw';

const iconSettingsDecorator: Decorator = (Story) => (
	<div className="slds-p-around_medium">
		<IconSettings iconPath="/assets/icons">
			<Story />
		</IconSettings>
	</div>
);

const meta = {
	title: 'Components/Checkbox',
	tags: ['controls'],
	component: Checkbox,
	decorators: [iconSettingsDecorator],
	args: {
		checked: false,
		onChange: fn(),
		onFocus: fn(),
		onBlur: fn(),
	},
	argTypes: {
		onChange: { control: false },
		onFocus: { control: false },
		onBlur: { control: false },
	},
	// Checkbox is controlled: a change updates the story's `checked` arg.
	render: function Render(args) {
		const [, updateArgs] = useArgs();
		return (
			<Checkbox
				{...args}
				onChange={(event, data) => {
					updateArgs({ checked: data.checked });
					args.onChange?.(event, data);
				}}
			/>
		);
	},
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

// ============================================
// Base Checkbox Variants
// ============================================

export const Base: Story = {
	args: {
		id: 'checkbox-base',
		labels: { label: 'Checkbox Label' },
		name: 'checkbox-base',
	},
};
export const Checked: Story = {
	args: {
		id: 'checkbox-checked',
		labels: { label: 'Checked Checkbox' },
		name: 'checkbox-checked',
		checked: true,
	},
};
export const Disabled: Story = {
	args: {
		id: 'checkbox-disabled',
		labels: { label: 'Disabled Checkbox' },
		name: 'checkbox-disabled',
		disabled: true,
	},
};
export const DisabledChecked: Story = {
	args: {
		id: 'checkbox-disabled-checked',
		labels: { label: 'Disabled & Checked' },
		name: 'checkbox-disabled-checked',
		disabled: true,
		checked: true,
	},
};
export const Required: Story = {
	args: {
		id: 'checkbox-required',
		labels: { label: 'Required Checkbox' },
		name: 'checkbox-required',
		required: true,
	},
};
export const WithError: Story = {
	args: {
		id: 'checkbox-error',
		labels: { label: 'Checkbox with Error' },
		name: 'checkbox-error',
		errorText: 'This field is required.',
		required: true,
	},
};
/** Indeterminate state is set programmatically and cannot be set by user interaction. */
export const Indeterminate: Story = {
	render: () => <IndeterminateExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(indeterminateSource),
};

export const WithAssistiveText: Story = {
	args: {
		id: 'checkbox-assistive',
		assistiveText: {
			label: 'This text is read by screen readers but not visible',
		},
		labels: { label: 'Checkbox with Assistive Text' },
		name: 'checkbox-assistive',
	},
};
// ============================================
// Toggle Variant
// ============================================

export const Toggle: Story = {
	args: {
		id: 'checkbox-toggle',
		labels: { label: 'Toggle Switch' },
		name: 'checkbox-toggle',
		variant: 'toggle',
	},
};
export const ToggleChecked: Story = {
	args: {
		id: 'checkbox-toggle-checked',
		labels: { label: 'Toggle (On)' },
		name: 'checkbox-toggle-checked',
		variant: 'toggle',
		checked: true,
	},
};
export const ToggleDisabled: Story = {
	args: {
		id: 'checkbox-toggle-disabled',
		labels: { label: 'Disabled Toggle' },
		name: 'checkbox-toggle-disabled',
		variant: 'toggle',
		disabled: true,
	},
};
export const ToggleRequired: Story = {
	args: {
		id: 'checkbox-toggle-required',
		labels: { label: 'Required Toggle' },
		name: 'checkbox-toggle-required',
		variant: 'toggle',
		required: true,
	},
};
export const ToggleWithError: Story = {
	args: {
		id: 'checkbox-toggle-error',
		labels: { label: 'Toggle with Error' },
		name: 'checkbox-toggle-error',
		variant: 'toggle',
		errorText: 'Please enable this setting.',
	},
};
export const ToggleCustomLabels: Story = {
	args: {
		id: 'checkbox-toggle-custom',
		labels: {
			label: 'Custom Toggle Labels',
			toggleEnabled: 'Yes',
			toggleDisabled: 'No',
		},
		name: 'checkbox-toggle-custom',
		variant: 'toggle',
	},
};
// ============================================
// Button Group Variant
// ============================================

// ============================================
// Doc Site Examples
// ============================================

/**
 * The `button-group` variant only renders correctly inside a
 * `ButtonGroup variant="checkbox"`, which supplies the group wrapper.
 */
export const ButtonGroup: Story = {
	render: () => <ButtonGroupExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(buttonGroupSource),
};

/** Default checkbox examples from documentation */
export const DocSiteDefault: Story = {
	render: () => <DefaultExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(defaultSource),
};

/** Error state checkbox from documentation */
export const DocSiteError: Story = {
	render: () => <ErrorExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(errorSource),
};

/** Toggle variant from documentation */
export const DocSiteToggle: Story = {
	render: () => <ToggleExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(toggleSource),
};

/** Grouped checkboxes with a tri-state parent */
export const DocSiteGroupedWithTristate: Story = {
	render: () => <GroupedWithTristateExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(groupedWithTristateSource),
};
