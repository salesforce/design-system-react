import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { action } from 'storybook/actions';
import IconSettings from '../../icon-settings';

import ColorPicker, {
	type ColorPickerEvents,
	type ColorPickerProps,
} from '../index';

// eslint-disable-next-line camelcase
import UNSAFE_DirectionSettings from '../../utilities/UNSAFE_direction';

import Default from '../__examples__/default';

const HEX_REGEX_6_DIGITS = /^#([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i;

const handleChange = (
	event: React.SyntheticEvent,
	data: { color: string; isValid?: boolean }
) => {
	// Storybook can't serialize a React event (it's circular), so log only the data
	action('onChange')(data);
};

const customOuterInputValidator = (hex: string) =>
	!hex || HEX_REGEX_6_DIGITS.test(hex);

// `value` (and `valueWorking`, when a story sets it) are controlled, so stories keep them in state.
// `isOpen` is controlled too: ColorPicker requests open and close, and this parent decides.
/** ColorPickerProps with `events` optional: the wrapper supplies the handlers. */
type StatefulColorPickerProps = ColorPickerProps extends infer P
	? P extends unknown
		? Omit<P, 'events' | 'disabled'> & {
				disabled?: boolean;
				events?: ColorPickerEvents;
			}
		: never
	: never;

const StatefulColorPicker = (props: StatefulColorPickerProps) => {
	const [value, setValue] = useState(props.value ?? '');
	const [valueWorking, setValueWorking] = useState(props.valueWorking);
	const [isOpen, setIsOpen] = useState(
		props.isOpen ?? props.defaultIsOpen ?? false
	);
	const { events = {} } = props;

	return (
		<ColorPicker
			{...props}
			defaultIsOpen={undefined}
			isOpen={isOpen}
			events={{
				...events,
				onRequestOpen: () => {
					action('onRequestOpen')();
					setIsOpen(true);
					events.onRequestOpen?.();
				},
				onRequestClose: (event, data) => {
					action('onRequestClose')(data);
					setIsOpen(false);
					events.onRequestClose?.(event, data);
				},
				onChange: (event, data) => {
					setValue(data.color);
					events.onChange?.(event, data);
				},
				onWorkingColorChange: (event, data) => {
					if (valueWorking !== undefined) {
						setValueWorking(data.color.hex);
					}
					events.onWorkingColorChange?.(event, data);
				},
			}}
			value={value}
			valueWorking={valueWorking}
		/>
	);
};

const meta: Meta<typeof ColorPicker> = {
	title: 'Components/ColorPicker',
	component: ColorPicker,
	args: {
		value: '',
	},
	render: (args) => <StatefulColorPicker {...args} />,
	decorators: [
		(Story) => (
			<div className="slds-p-around_medium">
				<IconSettings iconPath="/assets/icons">
					<Story />
				</IconSettings>
			</div>
		),
	],
	parameters: {
		docs: {
			description: {
				component:
					'The Unified Color Picker component allows for a fully accessible and configurable color picker, allowing the user to pick from a set of predefined colors (swatches), or to pick a custom color using a HSB selection interface.',
			},
		},
	},
};

export default meta;

type Story = StoryObj<typeof ColorPicker>;

export const DefaultStory: Story = {
	name: 'Default',
	args: {
		className: 'test_class_name',
		events: { onChange: handleChange },
		labels: { label: 'Choose Color' },
		id: 'default-color-picker',
	},
};

export const RightToLeft: Story = {
	name: 'Default - Right to Left (RTL)',
	render: () => (
		// eslint-disable-next-line
		<UNSAFE_DirectionSettings.Provider value="rtl">
			<div dir="rtl">
				<StatefulColorPicker
					className="test_class_name"
					events={{ onChange: handleChange }}
					labels={{ label: 'Choose Color' }}
					id="default-color-picker"
					value=""
				/>
			</div>
		</UNSAFE_DirectionSettings.Provider>
	),
};

export const NoLabel: Story = {
	name: 'No label',
	args: {
		className: 'test_class_name',
		events: { onChange: handleChange },
		assistiveText: { label: 'I should be read' },
		id: 'default-color-picker',
	},
};

export const CustomOnly: Story = {
	args: {
		events: { onChange: handleChange },
		id: 'custom-only-color-picker',
		labels: { label: 'Choose Color' },
		variant: 'custom',
	},
};

export const SwatchOnly: Story = {
	args: {
		events: { onChange: handleChange },
		id: 'swatch-only-color-picker',
		labels: { label: 'Choose Color' },
		variant: 'swatches',
	},
};

export const PredefinedColors: Story = {
	args: {
		events: { onChange: handleChange },
		id: 'predefined-color-picker',
		labels: { label: 'Choose Color' },
		swatchColors: [
			'#000000',
			'#ff0000',
			'#00ff00',
			'#0000ff',
			'#ffff00',
			'#ff00ff',
			'#00ffff',
			'#ffffff',
			'',
		],
		value: '#000000',
	},
};

export const PredefinedColorsOnly: Story = {
	args: {
		value: '#000000',
		events: { onChange: handleChange },
		id: 'predefined-only-color-picker',
		labels: { label: 'Choose Color' },
		swatchColors: [
			'#000000',
			'#ff0000',
			'#00ff00',
			'#0000ff',
			'#ffff00',
			'#ff00ff',
			'#00ffff',
			'#ffffff',
			'',
		],
		variant: 'swatches',
	},
};

export const HiddenInput: Story = {
	args: {
		events: { onChange: handleChange },
		hideInput: true,
		id: 'hidden-input-color-picker',
		labels: { label: 'Choose Color' },
	},
};

export const CustomTabSelected: Story = {
	args: {
		defaultSelectedTab: 'custom',
		events: { onChange: handleChange },
		id: 'Custom-tab-default-color-picker',
		labels: { label: 'Choose Color' },
	},
};

export const OuterInputErrorState: Story = {
	name: 'Outer Input in Error State',
	args: {
		events: { onChange: handleChange },
		errorText: 'Hex is invalid. Please correct this field.',
		id: 'outer-input-error-state-color-picker',
		labels: { label: 'Choose Color' },
		value: '#invalid',
	},
};

export const WorkingColorErrorState: Story = {
	name: 'Working Color Input in Error State',
	args: {
		events: { onChange: handleChange },
		errorTextWorkingColor: 'Hex is invalid. Please correct this field.',
		id: 'working-color-error-state-color-picker',
		labels: { label: 'Choose Color' },
		valueWorking: '#f',
		variant: 'custom',
	},
};

export const CustomValidator: Story = {
	args: {
		events: { onChange: handleChange },
		validateColor: customOuterInputValidator,
		validateWorkingColor: customOuterInputValidator,
		id: 'custom-validator-color-picker',
		labels: { label: 'Choose Color' },
	},
};

export const Disabled: Story = {
	name: 'Color Picker Disabled',
	args: {
		id: 'color-picker',
		disabled: true,
		labels: { label: 'Choose Color' },
	},
};

export const MenuOpen: Story = {
	name: 'ColorPicker Menu Open',
	args: {
		id: 'color-picker',
		classNameMenu: 'test_class_name_menu',
		isOpen: true,
		labels: { label: 'Choose Color' },
	},
};

export const DocSiteDefault: Story = {
	name: 'Doc site Default',
	render: () => <Default />,
};
