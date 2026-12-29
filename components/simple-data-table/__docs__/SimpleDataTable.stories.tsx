import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import IconSettings from '../../icon-settings';
import SimpleDataTable from '../index';
import { recipeParameters } from '../../../.storybook/recipe';
import BasicFluidExample from '../__examples__/basic-fluid';
import basicFluidSource from '../__examples__/basic-fluid?raw';
import SortableExample from '../__examples__/sortable';
import sortableSource from '../__examples__/sortable?raw';
import BasicFluidStripedExample from '../__examples__/basic-fluid-striped';
import basicFluidStripedSource from '../__examples__/basic-fluid-striped?raw';
import BasicFluidNoRowHoverExample from '../__examples__/basic-fluid-no-row-hover';
import basicFluidNoRowHoverSource from '../__examples__/basic-fluid-no-row-hover?raw';
import BasicFluidColumnBorderedExample from '../__examples__/basic-fluid-column-bordered';
import basicFluidColumnBorderedSource from '../__examples__/basic-fluid-column-bordered?raw';
import BasicFluidHeadlessExample from '../__examples__/basic-fluid-headless';
import basicFluidHeadlessSource from '../__examples__/basic-fluid-headless?raw';
import BasicFixedLayoutExample from '../__examples__/basic-fixed-layout';
import basicFixedLayoutSource from '../__examples__/basic-fixed-layout?raw';
import AdvancedExample from '../__examples__/advanced';
import advancedSource from '../__examples__/advanced?raw';
import AdvancedSingleSelectExample from '../__examples__/advanced-single-select';
import advancedSingleSelectSource from '../__examples__/advanced-single-select?raw';
import AdvancedSingleSelectFixedHeaderExample from '../__examples__/advanced-single-select-fixed-header';
import advancedSingleSelectFixedHeaderSource from '../__examples__/advanced-single-select-fixed-header?raw';
import AdvancedHeaderRowExample from '../__examples__/advanced-header-row';
import advancedHeaderRowSource from '../__examples__/advanced-header-row?raw';
import FixedHeaderExample from '../__examples__/fixed-header';
import fixedHeaderSource from '../__examples__/fixed-header?raw';
import InteractiveElementsExample from '../__examples__/interactive-elements-table';
import interactiveElementsSource from '../__examples__/interactive-elements-table?raw';
import FixedHeaderHorizontalScrollingExample from '../__examples__/fixed-header-horizontal-scrolling';
import fixedHeaderHorizontalScrollingSource from '../__examples__/fixed-header-horizontal-scrolling?raw';
import JoinedWithPageHeaderExample from '../__examples__/joined-with-page-header';
import joinedWithPageHeaderSource from '../__examples__/joined-with-page-header?raw';
import CustomClassesExample from '../__examples__/custom-classes';
import customClassesSource from '../__examples__/custom-classes?raw';
import InfiniteScrollingExample from '../__examples__/infinite-scrolling';
import infiniteScrollingSource from '../__examples__/infinite-scrolling?raw';

const iconSettingsDecorator: Decorator = (Story) => (
	<div className="slds-p-around_medium">
		<IconSettings iconPath="/assets/icons">
			<Story />
		</IconSettings>
	</div>
);

const meta = {
	title: 'Components/SimpleDataTable',
	tags: ['controls'],
	component: SimpleDataTable,
	decorators: [iconSettingsDecorator],
} satisfies Meta<typeof SimpleDataTable>;

export default meta;
// The meta does not set the required `items`, so the recipes (which take no
// args) use this type.
type RecipeStory = StoryObj<typeof SimpleDataTable>;

export const BasicFluidLayoutDefault: RecipeStory = {
	name: 'Basic Fluid Layout (Default)',
	tags: ['!controls', 'recipe'],
	render: () => <BasicFluidExample />,
	parameters: recipeParameters(basicFluidSource),
};

export const Sortable: RecipeStory = {
	tags: ['!controls', 'recipe'],
	render: () => <SortableExample />,
	parameters: recipeParameters(sortableSource),
};

export const BasicFluidLayoutStriped: RecipeStory = {
	name: 'Basic Fluid Layout - Striped',
	tags: ['!controls', 'recipe'],
	render: () => <BasicFluidStripedExample />,
	parameters: recipeParameters(basicFluidStripedSource),
};

export const BasicFluidLayoutNoRowHover: RecipeStory = {
	name: 'Basic Fluid Layout - No Row Hover',
	tags: ['!controls', 'recipe'],
	render: () => <BasicFluidNoRowHoverExample />,
	parameters: recipeParameters(basicFluidNoRowHoverSource),
};

export const BasicFluidLayoutColumnBordered: RecipeStory = {
	name: 'Basic Fluid Layout - Column Bordered',
	tags: ['!controls', 'recipe'],
	render: () => <BasicFluidColumnBorderedExample />,
	parameters: recipeParameters(basicFluidColumnBorderedSource),
};

export const BasicFluidLayoutHeadless: RecipeStory = {
	name: 'Basic Fluid Layout - Headless',
	tags: ['!controls', 'recipe'],
	render: () => <BasicFluidHeadlessExample />,
	parameters: recipeParameters(basicFluidHeadlessSource),
};

export const BasicFixedLayoutStory: RecipeStory = {
	name: 'Basic Fixed Layout',
	tags: ['!controls', 'recipe'],
	render: () => <BasicFixedLayoutExample />,
	parameters: recipeParameters(basicFixedLayoutSource),
};

export const AdvancedFixedLayout: RecipeStory = {
	name: 'Advanced (Fixed Layout)',
	tags: ['!controls', 'recipe'],
	render: () => <AdvancedExample />,
	parameters: recipeParameters(advancedSource),
};

export const AdvancedSingleSelectFixedLayout: RecipeStory = {
	name: 'Advanced Single Select (Fixed Layout)',
	tags: ['!controls', 'recipe'],
	render: () => <AdvancedSingleSelectExample />,
	parameters: recipeParameters(advancedSingleSelectSource),
};

export const AdvancedSingleSelectFixedHeaderStory: RecipeStory = {
	name: 'Advanced Single Select (Fixed Header)',
	tags: ['!controls', 'recipe'],
	render: () => <AdvancedSingleSelectFixedHeaderExample />,
	parameters: recipeParameters(advancedSingleSelectFixedHeaderSource),
};

export const AdvancedWithHeaderRow: RecipeStory = {
	name: 'Advanced with Header Row',
	tags: ['!controls', 'recipe'],
	render: () => <AdvancedHeaderRowExample />,
	parameters: recipeParameters(advancedHeaderRowSource),
};

export const FixedHeaderStory: RecipeStory = {
	name: 'Fixed Header',
	tags: ['!controls', 'recipe'],
	render: () => <FixedHeaderExample />,
	parameters: recipeParameters(fixedHeaderSource),
};

export const InteractiveElementsStory: RecipeStory = {
	name: 'Interactive Elements',
	tags: ['!controls', 'recipe'],
	render: () => <InteractiveElementsExample />,
	parameters: recipeParameters(interactiveElementsSource),
};

export const FixedHeaderHorizontalScrolling: RecipeStory = {
	tags: ['!controls', 'recipe'],
	render: () => <FixedHeaderHorizontalScrollingExample />,
	parameters: recipeParameters(fixedHeaderHorizontalScrollingSource),
};

export const JoinedWithPageHeaderStory: RecipeStory = {
	name: 'Joined with Page Header',
	tags: ['!controls', 'recipe'],
	render: () => <JoinedWithPageHeaderExample />,
	parameters: recipeParameters(joinedWithPageHeaderSource),
};

export const CustomClassesStory: RecipeStory = {
	name: 'Custom Classes',
	tags: ['!controls', 'recipe'],
	render: () => <CustomClassesExample />,
	parameters: recipeParameters(customClassesSource),
};

export const InfiniteScrollingStory: RecipeStory = {
	name: 'Infinite Scrolling',
	tags: ['!controls', 'recipe'],
	render: () => <InfiniteScrollingExample />,
	parameters: recipeParameters(infiniteScrollingSource),
};
