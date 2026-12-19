import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import IconSettings from '../../icon-settings';
import ExpandableSection from '../';
import { recipeParameters } from '../../../.storybook/recipe';
import ControlledExample from '../__examples__/controlled';
import controlledSource from '../__examples__/controlled?raw';
import ControlledButtonExample from '../__examples__/controlled-button';
import controlledButtonSource from '../__examples__/controlled-button?raw';
import DefaultExample from '../__examples__/default';
import defaultSource from '../__examples__/default?raw';
import MultipleSectionsExample from '../__examples__/multiple-sections';
import multipleSectionsSource from '../__examples__/multiple-sections?raw';
import NonCollapsibleExample from '../__examples__/non-collapsible';
import nonCollapsibleSource from '../__examples__/non-collapsible?raw';
import RichContentExample from '../__examples__/rich-content';
import richContentSource from '../__examples__/rich-content?raw';

const iconSettingsDecorator: Decorator = (Story) => (
	<div className="slds-p-around_medium" style={{ maxWidth: '600px' }}>
		<IconSettings iconPath="/assets/icons">
			<Story />
		</IconSettings>
	</div>
);

const meta = {
	title: 'Components/ExpandableSection',
	tags: ['controls'],
	component: ExpandableSection,
	decorators: [iconSettingsDecorator],
	args: {
		title: 'Expandable Section',
		onToggleOpen: fn(),
	},
	argTypes: {
		isOpen: { control: 'boolean' },
		nonCollapsible: { control: 'boolean' },
		onToggleOpen: { control: false },
	},
} satisfies Meta<typeof ExpandableSection>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Default expandable section (uncontrolled) */
export const Default: Story = {
	args: {
		children: (
			<>
				<p>
					This is the content of the expandable section. It can contain any
					React content.
				</p>
				<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
			</>
		),
	},
};

/** Initially collapsed */
export const InitiallyCollapsed: Story = {
	args: {
		title: 'Initially Collapsed',
		defaultIsOpen: false,
		children: <p>This section starts collapsed. Click to expand.</p>,
	},
};

/** Non-collapsible */
export const NonCollapsible: Story = {
	args: {
		title: 'Non-Collapsible Section',
		nonCollapsible: true,
		children: (
			<p>This section cannot be collapsed. It&apos;s always visible.</p>
		),
	},
};

/** Controlled example */
export const Controlled: Story = {
	render: () => <ControlledButtonExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(controlledButtonSource),
};

/** Multiple sections */
export const MultipleSections: Story = {
	render: () => <MultipleSectionsExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(multipleSectionsSource),
};

/** With rich content */
export const WithRichContent: Story = {
	render: () => <RichContentExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(richContentSource),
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

export const ControlledLLM: Story = {
	name: 'Controlled (LLM)',
	render: () => <ControlledExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(controlledSource),
};

export const NonCollapsibleLLM: Story = {
	name: 'Non Collapsible (LLM)',
	render: () => <NonCollapsibleExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(nonCollapsibleSource),
};
