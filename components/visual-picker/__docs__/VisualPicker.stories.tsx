import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import IconSettings from '../../icon-settings';
import VisualPicker from '../';
import { recipeParameters } from '../../../.storybook/recipe';
import RadioPickerExample from '../__examples__/radio-picker';
import radioPickerSource from '../__examples__/radio-picker?raw';
import CheckboxPickerExample from '../__examples__/checkbox-picker';
import checkboxPickerSource from '../__examples__/checkbox-picker?raw';
import LargeSizeExample from '../__examples__/large-size';
import largeSizeSource from '../__examples__/large-size?raw';
import VerticalLayoutExample from '../__examples__/vertical-layout';
import verticalLayoutSource from '../__examples__/vertical-layout?raw';
import CoverablePickerExample from '../__examples__/coverable-picker';
import coverablePickerSource from '../__examples__/coverable-picker?raw';
import CoverableDocExample from '../__examples__/coverable';
import coverableDocSource from '../__examples__/coverable?raw';
import NonCoverableDocExample from '../__examples__/non-coverable';
import nonCoverableDocSource from '../__examples__/non-coverable?raw';
import VerticalDocExample from '../__examples__/vertical';
import verticalDocSource from '../__examples__/vertical?raw';

const iconSettingsDecorator: Decorator = (Story) => (
	<div className="slds-p-around_medium">
		<IconSettings iconPath="/assets/icons">
			<Story />
		</IconSettings>
	</div>
);

const meta = {
	title: 'Components/VisualPicker',
	tags: ['controls'],
	component: VisualPicker,
	decorators: [iconSettingsDecorator],
	argTypes: {
		size: {
			control: { type: 'select' },
			options: ['medium', 'large'],
		},
		vertical: { control: 'boolean' },
		coverable: { control: 'boolean' },
	},
} satisfies Meta<typeof VisualPicker>;

export default meta;
type Story = StoryObj<typeof meta>;

// Radio variant
export const RadioPicker: Story = {
	render: () => <RadioPickerExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(radioPickerSource),
};

// Checkbox variant
export const CheckboxPicker: Story = {
	render: () => <CheckboxPickerExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(checkboxPickerSource),
};

// Large size
export const LargeSize: Story = {
	render: () => <LargeSizeExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(largeSizeSource),
};

// Vertical layout
export const VerticalLayout: Story = {
	render: () => <VerticalLayoutExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(verticalLayoutSource),
};

// Coverable: icons cover the tile, swapped for a check when selected
export const Coverable: Story = {
	render: () => <CoverablePickerExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(coverablePickerSource),
};

// ============================================
// Site examples
// ============================================

export const CoverableLLM: Story = {
	name: 'Coverable (LLM)',
	render: () => <CoverableDocExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(coverableDocSource),
};

export const NonCoverable: Story = {
	render: () => <NonCoverableDocExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(nonCoverableDocSource),
};

export const Vertical: Story = {
	render: () => <VerticalDocExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(verticalDocSource),
};
