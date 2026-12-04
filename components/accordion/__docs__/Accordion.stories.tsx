import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import IconSettings from '../../icon-settings';
import Accordion from '../index';
import { recipeParameters } from '../../../.storybook/recipe';
import DefaultExample from '../__examples__/default';
import defaultSource from '../__examples__/default?raw';
import MultipleExpandedExample from '../__examples__/multiple-expanded';
import multipleExpandedSource from '../__examples__/multiple-expanded?raw';
import RichContentExample from '../__examples__/rich-content';
import richContentSource from '../__examples__/rich-content?raw';
import PanelActionsExample from '../__examples__/panel-actions';
import panelActionsSource from '../__examples__/panel-actions?raw';

// Decorators are typed constants: an inline one makes `satisfies Meta` infer
// `never` for union props.
const iconSettingsDecorator: Decorator = (Story) => (
	<div className="slds-p-around_medium" style={{ maxWidth: '600px' }}>
		<IconSettings iconPath="/assets/icons">
			<Story />
		</IconSettings>
	</div>
);

// Each AccordionPanel's `expanded` is controlled, so every story is a recipe
// that keeps that state.
const meta = {
	title: 'Components/Accordion',
	// The sidebar shows a Controls icon; recipe stories swap it for a code icon.
	tags: ['controls'],
	component: Accordion,
	args: { children: [] },
	decorators: [iconSettingsDecorator],
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	render: () => <DefaultExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(defaultSource),
};

export const MultipleExpanded: Story = {
	render: () => <MultipleExpandedExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(multipleExpandedSource),
};

export const WithRichContent: Story = {
	render: () => <RichContentExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(richContentSource),
};

// ============================================
// Doc Site Examples
// ============================================

export const DocSitePanelActions: Story = {
	render: () => <PanelActionsExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(panelActionsSource),
};
