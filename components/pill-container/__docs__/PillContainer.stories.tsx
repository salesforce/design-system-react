import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import IconSettings from '../../icon-settings';
import PillContainer from '../index';
import Icon from '../../icon';
import { recipeParameters } from '../../../.storybook/recipe';
import InteractiveExample from '../__examples__/interactive';
import interactiveSource from '../__examples__/interactive?raw';
import BaseExample from '../__examples__/base';
import baseSource from '../__examples__/base?raw';
import IconsExample from '../__examples__/icons';
import iconsSource from '../__examples__/icons?raw';
import AvatarsExample from '../__examples__/avatars';
import avatarsSource from '../__examples__/avatars?raw';
import BareExample from '../__examples__/bare';
import bareSource from '../__examples__/bare?raw';

const initialOptions = [
	{ id: '1', label: 'Acme', title: 'Acme Corporation' },
	{ id: '2', label: 'Salesforce.com', title: 'Salesforce.com, Inc.' },
	{ id: '3', label: 'Globex', title: 'Globex Corporation' },
];

// Decorators are typed constants: an inline one makes `satisfies Meta` infer
// `never` for union props.
const iconSettingsDecorator: Decorator = (Story) => (
	<div className="slds-p-around_medium" style={{ maxWidth: '600px' }}>
		<IconSettings iconPath="/assets/icons">
			<Story />
		</IconSettings>
	</div>
);

const meta = {
	title: 'Components/PillContainer',
	// The sidebar shows a Controls icon; recipe stories swap it for a code icon.
	tags: ['controls'],
	component: PillContainer,
	args: { options: initialOptions },
	decorators: [iconSettingsDecorator],
	argTypes: {
		events: { control: false },
		variant: {
			control: { type: 'select' },
			options: ['base', 'bare'],
		},
	},
} satisfies Meta<typeof PillContainer>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default pill container
export const Default: Story = {};

// Interactive example with removal
export const Interactive: Story = {
	render: () => <InteractiveExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(interactiveSource),
};

// Bare variant
export const BareVariant: Story = {
	args: { variant: 'bare' },
};

// With icons
export const WithIcons: Story = {
	args: {
		options: [
			{
				id: '1',
				label: 'Account',
				icon: <Icon category="standard" name="account" size="small" />,
			},
			{
				id: '2',
				label: 'Contact',
				icon: <Icon category="standard" name="contact" size="small" />,
			},
			{
				id: '3',
				label: 'Opportunity',
				icon: <Icon category="standard" name="opportunity" size="small" />,
			},
		],
	},
};

// With error state
export const WithError: Story = {
	args: {
		options: [
			{ id: '1', label: 'Valid Item' },
			{ id: '2', label: 'Invalid Item', error: true },
			{ id: '3', label: 'Another Valid' },
		],
	},
};

// Empty state
export const Empty: Story = {
	args: { options: [] },
	render: (args) => (
		<div>
			<p className="slds-m-bottom_small">
				When options is empty, the component returns null:
			</p>
			<PillContainer {...args} />
			<p className="slds-text-color_weak">(Nothing rendered above)</p>
		</div>
	),
};

// ============================================
// Doc Site Examples
// ============================================

export const DocSiteBase: Story = {
	render: () => <BaseExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(baseSource),
};

export const DocSiteWithIcons: Story = {
	render: () => <IconsExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(iconsSource),
};

export const DocSiteWithAvatars: Story = {
	render: () => <AvatarsExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(avatarsSource),
};

export const DocSiteBare: Story = {
	render: () => <BareExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(bareSource),
};
