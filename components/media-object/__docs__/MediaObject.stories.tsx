import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import IconSettings from '../../icon-settings';
import MediaObject from '../index';
import Icon from '../../icon';
import { recipeParameters } from '../../../.storybook/recipe';
import DefaultExample from '../__examples__/default';
import defaultSource from '../__examples__/default?raw';
import VerticallyCenteredExample from '../__examples__/vertically-centered';
import verticallyCenteredSource from '../__examples__/vertically-centered?raw';

// Decorators are typed constants: an inline one makes `satisfies Meta` infer
// `never` for union props.
const iconSettingsDecorator: Decorator = (Story) => (
	<div className="slds-p-around_medium">
		<IconSettings iconPath="/assets/icons">
			<Story />
		</IconSettings>
	</div>
);

const body =
	'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Fugiat minus molestias reprehenderit consequuntur sapiente. Modi veritatis totam accusantium numquam assumenda. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Fugiat minus molestias reprehenderit consequuntur sapiente. Modi veritatis totam accusantium numquam assumenda.';

const meta = {
	title: 'Components/MediaObject',
	// The sidebar shows a Controls icon; recipe stories swap it for a code icon.
	tags: ['controls'],
	component: MediaObject,
	decorators: [iconSettingsDecorator],
	argTypes: { figure: { control: false } },
} satisfies Meta<typeof MediaObject>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
	args: {
		body,
		figure: <Icon category="standard" name="user" size="medium" />,
	},
};

export const FigureVerticalCenter: Story = {
	args: {
		body,
		figure: <Icon category="standard" name="user" size="medium" />,
		verticalCenter: true,
	},
};

// ============================================
// Doc Site Examples
// ============================================

export const DocsSiteDefault: Story = {
	render: () => <DefaultExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(defaultSource),
};

export const DocsSiteVerticallyCentered: Story = {
	name: 'Docs site VerticallyCentered',
	render: () => <VerticallyCenteredExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(verticallyCenteredSource),
};
