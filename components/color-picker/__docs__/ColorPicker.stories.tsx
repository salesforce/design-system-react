import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { fn } from 'storybook/test';
import IconSettings from '../../icon-settings';
import ColorPicker from '../index';
import UNSAFE_DirectionSettings from '../../utilities/UNSAFE_direction';
import { recipeParameters } from '../../../.storybook/recipe';
import ControlledColor from '../__examples__/controlled-color';
import controlledColorSource from '../__examples__/controlled-color?raw';

const HEX_REGEX_6_DIGITS = /^#([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i;

const customOuterInputValidator = (hex: string) =>
	!hex || HEX_REGEX_6_DIGITS.test(hex);

// Decorators are typed constants: an inline one makes `satisfies Meta` infer
// `never` for the union props.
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

const meta = {
	title: 'Components/ColorPicker',
	// The sidebar shows a Controls icon; recipe stories swap it for a code icon.
	tags: ['controls'],
	component: ColorPicker,
	args: {
		value: '',
		events: { onChange: fn(), onRequestOpen: fn(), onRequestClose: fn() },
	},
	argTypes: {
		events: { control: false },
		validateColor: { control: false },
		validateWorkingColor: { control: false },
	},
	// `value` (and `valueWorking` and `isOpen`, when a story sets them) are
	// controlled: a change updates the story's args, and Controls follows it.
	render: function Render(args) {
		const [, updateArgs] = useArgs();
		return (
			<ColorPicker
				{...args}
				events={{
					...args.events,
					// A story that sets `isOpen` controls it; the others leave it out.
					onRequestOpen: () => {
						if (args.isOpen !== undefined) updateArgs({ isOpen: true });
						args.events?.onRequestOpen?.();
					},
					onRequestClose: (event, data) => {
						if (args.isOpen !== undefined) updateArgs({ isOpen: false });
						args.events?.onRequestClose?.(event, data);
					},
					onChange: (event, data) => {
						updateArgs({ value: data.color });
						args.events?.onChange?.(event, data);
					},
					onWorkingColorChange: (event, data) => {
						if (args.valueWorking !== undefined)
							updateArgs({ valueWorking: data.color.hex });
						args.events?.onWorkingColorChange?.(event, data);
					},
				}}
			/>
		);
	},
	decorators: [iconSettingsDecorator],
	parameters: {
		docs: {
			description: {
				component:
					'The Unified Color Picker component allows for a fully accessible and configurable color picker, allowing the user to pick from a set of predefined colors (swatches), or to pick a custom color using a HSB selection interface.',
			},
		},
	},
} satisfies Meta<typeof ColorPicker>;

export default meta;

type Story = StoryObj<typeof meta>;

export const DefaultStory: Story = {
	name: 'Default',
	args: {
		className: 'test_class_name',
		labels: { label: 'Choose Color' },
		id: 'default-color-picker',
	},
};

export const RightToLeft: Story = {
	name: 'Default - Right to Left (RTL)',
	args: {
		className: 'test_class_name',
		labels: { label: 'Choose Color' },
		id: 'default-color-picker',
	},
	decorators: [rtlDecorator],
};

export const NoLabel: Story = {
	name: 'No label',
	args: {
		className: 'test_class_name',
		assistiveText: { label: 'I should be read' },
		id: 'default-color-picker',
	},
};

export const CustomOnly: Story = {
	args: {
		id: 'custom-only-color-picker',
		labels: { label: 'Choose Color' },
		variant: 'custom',
	},
};

export const SwatchOnly: Story = {
	args: {
		id: 'swatch-only-color-picker',
		labels: { label: 'Choose Color' },
		variant: 'swatches',
	},
};

export const PredefinedColors: Story = {
	args: {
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
		hideInput: true,
		id: 'hidden-input-color-picker',
		labels: { label: 'Choose Color' },
	},
};

export const CustomTabSelected: Story = {
	args: {
		defaultSelectedTab: 'custom',
		id: 'Custom-tab-default-color-picker',
		labels: { label: 'Choose Color' },
	},
};

export const OuterInputErrorState: Story = {
	name: 'Outer Input in Error State',
	args: {
		errorText: 'Hex is invalid. Please correct this field.',
		id: 'outer-input-error-state-color-picker',
		labels: { label: 'Choose Color' },
		value: '#invalid',
	},
};

export const WorkingColorErrorState: Story = {
	name: 'Working Color Input in Error State',
	args: {
		errorTextWorkingColor: 'Hex is invalid. Please correct this field.',
		id: 'working-color-error-state-color-picker',
		labels: { label: 'Choose Color' },
		valueWorking: '#f',
		variant: 'custom',
	},
};

export const CustomValidator: Story = {
	args: {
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
	render: () => <ControlledColor />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(controlledColorSource),
};
