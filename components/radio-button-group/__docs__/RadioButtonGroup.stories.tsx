import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { fn } from 'storybook/test';
import RadioButtonGroup from '../index';
import Radio from '../radio';
import { recipeParameters } from '../../../.storybook/recipe';
import BaseExample from '../__examples__/base';
import baseSource from '../__examples__/base?raw';

// Decorators are typed constants: an inline one makes `satisfies Meta` infer
// `never` for union props.
const pageDecorator: Decorator = (Story) => (
	<div className="slds-p-around_medium">
		<Story />
	</div>
);

// Puts a caps heading above the group, so each story says what it shows.
const headingDecorator = (heading: string): Decorator =>
	function WithHeading(Story) {
		return (
			<div>
				<h1 className="slds-text-title_caps slds-p-vertical_medium">
					{heading}
				</h1>
				<Story />
			</div>
		);
	};

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];

const meta = {
	title: 'Components/RadioButtonGroup',
	// The sidebar shows a Controls icon; recipe stories swap it for a code icon.
	tags: ['controls'],
	component: RadioButtonGroup,
	args: {
		labels: { label: 'Day of week' },
		name: 'radio-button-group-name',
		value: 'Tue',
		onChange: fn(),
		children: days.map((day) => (
			<Radio
				key={day}
				id={day}
				labels={{ label: day }}
				value={day}
				variant="button-group"
			/>
		)),
	},
	argTypes: { children: { control: false }, onChange: { control: false } },
	// RadioButtonGroup is controlled: a change updates the story's `value` arg.
	render: function Render(args) {
		const [, updateArgs] = useArgs();
		return (
			<RadioButtonGroup
				{...args}
				onChange={(event, data) => {
					updateArgs({ value: data.value });
					args.onChange?.(event, data);
				}}
			/>
		);
	},
	decorators: [pageDecorator],
} satisfies Meta<typeof RadioButtonGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base2: Story = {
	name: 'Base',
	decorators: [headingDecorator('Base')],
};

export const Disabled: Story = {
	args: { disabled: true },
	decorators: [headingDecorator('Disabled')],
};

export const Required: Story = {
	args: { required: true },
	decorators: [headingDecorator('Required')],
};

export const Error: Story = {
	args: {
		labels: {
			label: 'Day of week',
			error: 'There is an error',
		},
	},
	decorators: [headingDecorator('Error')],
};

// ============================================
// Doc Site Examples
// ============================================

export const DocsSiteBase: Story = {
	name: 'Docs site Base',
	render: () => <BaseExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(baseSource),
};
