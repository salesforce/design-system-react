import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import IconSettings from '../../icon-settings';
import DatePicker from '../../date-picker';
import DirectionSettings from '../index';
import { recipeParameters } from '../../../.storybook/recipe';
import RightToLeftExample from '../__examples__/right-to-left';
import rightToLeftSource from '../__examples__/right-to-left?raw';
import NestedRegionExample from '../__examples__/nested-region';
import nestedRegionSource from '../__examples__/nested-region?raw';

// Decorators are typed constants: an inline one makes `satisfies Meta` infer
// `never` for union props.
const iconSettingsDecorator: Decorator = (Story) => (
	<div className="slds-p-around_medium">
		<IconSettings iconPath="/assets/icons">
			<Story />
		</IconSettings>
	</div>
);

const formatDate = (date: Date | null | undefined): string =>
	date ? `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}` : '';
const parseDate = (dateString: string): Date => new Date(dateString);

// DirectionSettings is a provider with no markup of its own. The control
// stories wrap an open date picker, so the arrow keys show the direction.
const meta = {
	title: 'Components/DirectionSettings',
	// The sidebar shows a Controls icon; recipe stories swap it for a code icon.
	tags: ['controls'],
	component: DirectionSettings,
	decorators: [iconSettingsDecorator],
	args: { children: null },
	argTypes: {
		direction: { control: 'inline-radio', options: ['ltr', 'rtl'] },
		children: { control: false },
	},
	render: (args) => (
		<DirectionSettings {...args}>
			<div dir={args.direction} style={{ width: 240 }}>
				<DatePicker
					formatter={formatDate}
					labels={{ label: 'Date' }}
					onChange={() => {}}
					parser={parseDate}
					value={new Date(2024, 5, 14)}
				/>
			</div>
		</DirectionSettings>
	),
} satisfies Meta<typeof DirectionSettings>;

export default meta;
type Story = StoryObj<typeof meta>;

export const LeftToRight: Story = { args: { direction: 'ltr' } };

export const RightToLeft: Story = { args: { direction: 'rtl' } };

export const RightToLeftApp: Story = {
	name: 'Right-to-left app',
	render: () => <RightToLeftExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(rightToLeftSource),
};

export const NestedRegion: Story = {
	name: 'Right-to-left region',
	render: () => <NestedRegionExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(nestedRegionSource),
};
