import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import IconSettings from '../../icon-settings';
import Files from '../';
import { recipeParameters } from '../../../.storybook/recipe';
import ActionsExample from '../__examples__/actions';
import actionsSource from '../__examples__/actions?raw';
import Crop1By1Example from '../__examples__/crop-1-by-1';
import crop1By1Source from '../__examples__/crop-1-by-1?raw';
import Crop16By9Example from '../__examples__/crop-16-by-9';
import crop16By9Source from '../__examples__/crop-16-by-9?raw';
import CropsExample from '../__examples__/crops';
import cropsSource from '../__examples__/crops?raw';
import DefaultExample from '../__examples__/default';
import defaultSource from '../__examples__/default?raw';
import GridExample from '../__examples__/grid';
import gridSource from '../__examples__/grid?raw';
import LoadingExample from '../__examples__/loading';
import loadingSource from '../__examples__/loading?raw';
import NoImageExample from '../__examples__/no-image';
import noImageSource from '../__examples__/no-image?raw';
import NoTitleExample from '../__examples__/no-title';
import noTitleSource from '../__examples__/no-title?raw';
import NoTitleWithActionsExample from '../__examples__/no-title-with-actions';
import noTitleWithActionsSource from '../__examples__/no-title-with-actions?raw';
import WithActionsExample from '../__examples__/with-actions';
import withActionsSource from '../__examples__/with-actions?raw';
import WithExternalIconExample from '../__examples__/with-external-icon';
import withExternalIconSource from '../__examples__/with-external-icon?raw';

const iconSettingsDecorator: Decorator = (Story) => (
	<div className="slds-p-around_medium">
		<IconSettings iconPath="/assets/icons">
			<Story />
		</IconSettings>
	</div>
);

const meta = {
	title: 'Components/Files',
	tags: ['controls'],
	component: Files,
	decorators: [iconSettingsDecorator],
	argTypes: {
		crop: {
			control: { type: 'select' },
			options: ['16-by-9', '4-by-3', '1-by-1'],
		},
	},
} satisfies Meta<typeof Files>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Default files grid */
export const Default: Story = {
	render: () => <GridExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(gridSource),
};

/** 16 by 9 crop */
export const Crop16By9: Story = {
	render: () => <Crop16By9Example />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(crop16By9Source),
};

/** 1 by 1 crop (square) */
export const Crop1By1: Story = {
	render: () => <Crop1By1Example />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(crop1By1Source),
};

/** SLDS "File with actions": download and more-actions buttons by the title. */
export const WithActions: Story = {
	render: () => <WithActionsExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(withActionsSource),
};

/** SLDS "File with no title + actions": the buttons sit on the image's scrim. */
export const NoTitleWithActions: Story = {
	render: () => <NoTitleWithActionsExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(noTitleWithActionsSource),
};

// ============================================
// Doc Site Examples
// ============================================

export const DocSiteDefault: Story = {
	render: () => <DefaultExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(defaultSource),
};

export const DocSiteCrops: Story = {
	render: () => <CropsExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(cropsSource),
};

export const DocSiteLoading: Story = {
	render: () => <LoadingExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(loadingSource),
};

export const DocSiteNoTitle: Story = {
	render: () => <NoTitleExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(noTitleSource),
};

export const DocSiteWithExternalIcon: Story = {
	render: () => <WithExternalIconExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(withExternalIconSource),
};

export const DocSiteNoImage: Story = {
	render: () => <NoImageExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(noImageSource),
};

export const DocSiteActions: Story = {
	render: () => <ActionsExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(actionsSource),
};
