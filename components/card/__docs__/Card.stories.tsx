import type { Meta, StoryObj } from '@storybook/react-vite';
import IconSettings from '../../icon-settings';
import Button from '../../button';
import Card from '../index';
import CardEmpty from '../empty';
import Icon from '../../icon';
import { recipeParameters } from '../../../.storybook/recipe';
import WithItemsExample from '../__examples__/with-items';
import withItemsSource from '../__examples__/with-items?raw';
import InteractiveCardExample from '../__examples__/interactive-card';
import interactiveCardSource from '../__examples__/interactive-card?raw';
import CustomHeaderExample from '../__examples__/custom-header';
import customHeaderSource from '../__examples__/custom-header?raw';
import CustomHeadingExample from '../__examples__/custom-heading';
import customHeadingSource from '../__examples__/custom-heading?raw';
import WithoutHeaderExample from '../__examples__/without-header';
import withoutHeaderSource from '../__examples__/without-header?raw';
import RelatedListWithTableExample from '../__examples__/related-list-with-table';
import relatedListWithTableSource from '../__examples__/related-list-with-table?raw';

const meta = {
	title: 'Components/Card',
	// The sidebar shows a Controls icon; recipe stories swap it for a code icon.
	tags: ['controls'],
	component: Card,
	decorators: [
		(Story) => (
			<div className="slds-p-around_medium">
				<IconSettings iconPath="/assets/icons">
					<Story />
				</IconSettings>
			</div>
		),
	],
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Basic card with items
 */
export const WithItems: Story = {
	render: () => <WithItemsExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(withItemsSource),
};

/**
 * Interactive card with filtering
 */
export const InteractiveCard: Story = {
	render: () => <InteractiveCardExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(interactiveCardSource),
};

/**
 * Empty card state
 */
export const EmptyCard: Story = {
	args: {
		id: 'EmptyCard',
		heading: 'Related Items',
		icon: <Icon category="standard" name="document" size="small" />,
		headerActions: <Button label="New" />,
		empty: <CardEmpty heading="No Related Items" />,
	},
};

/**
 * Card with custom header using MediaObject
 */
export const CustomHeader: Story = {
	render: () => <CustomHeaderExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(customHeaderSource),
};

/**
 * Card with custom heading style
 */
export const CustomHeading: Story = {
	render: () => <CustomHeadingExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(customHeadingSource),
};

/**
 * Card with fixed height and scrollable body
 */
export const SetHeightCard: Story = {
	args: {
		bodyClassName: 'slds-grow slds-scrollable_y',
		className: 'slds-grid slds-grid_vertical',
		footer: <a href="#view-all">View All</a>,
		heading: 'Card with Set Height',
		icon: <Icon category="standard" name="document" size="small" />,
		style: { height: '300px' },
		children: (
			<div className="slds-card__body_inner">
				{Array.from({ length: 15 }, (_, i) => (
					<div key={i} className="slds-p-around_x-small">
						Scrollable content line {i + 1}
					</div>
				))}
			</div>
		),
	},
};

/**
 * Card without header
 */
export const WithoutHeader: Story = {
	render: () => <WithoutHeaderExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(withoutHeaderSource),
};

/**
 * Simple card with text content
 */
export const SimpleCard: Story = {
	args: {
		heading: 'Simple Card',
		icon: <Icon category="standard" name="account" size="small" />,
		children: (
			<div className="slds-card__body_inner slds-p-around_medium">
				<p>This is a simple card with text content.</p>
				<p>Cards are used to group related information.</p>
			</div>
		),
	},
};

// ============================================
// Doc Site Examples
// ============================================

export const DocSiteCardWithDataTable: Story = {
	render: () => <RelatedListWithTableExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(relatedListWithTableSource),
};
