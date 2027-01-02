import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import IconSettings from '../../icon-settings';
import Carousel, { type CarouselItemData } from '../';
import { recipeParameters } from '../../../.storybook/recipe';
import ControlledExample from '../__examples__/controlled';
import controlledSource from '../__examples__/controlled?raw';
import DefaultExample from '../__examples__/default';
import defaultSource from '../__examples__/default?raw';
import DefaultWithNavigationExample from '../__examples__/default-with-navigation';
import defaultWithNavigationSource from '../__examples__/default-with-navigation?raw';
import FormattedHeadingExample from '../__examples__/formatted-heading';
import formattedHeadingSource from '../__examples__/formatted-heading?raw';
import ThreeItemsExample from '../__examples__/three-items';
import threeItemsSource from '../__examples__/three-items?raw';

const iconSettingsDecorator: Decorator = (Story) => (
	<div className="slds-p-around_medium" style={{ maxWidth: '800px' }}>
		<IconSettings iconPath="/assets/icons">
			<Story />
		</IconSettings>
	</div>
);

const sampleItems: CarouselItemData[] = [
	{
		id: '1',
		heading: 'Visit App Exchange',
		description: 'Discover more apps and solutions for your business.',
		buttonLabel: 'Learn More',
		src: '/assets/images/carousel/carousel-01.jpg',
		href: '#',
	},
	{
		id: '2',
		heading: 'Click to Customize',
		description: 'Customize your Salesforce experience to fit your needs.',
		buttonLabel: 'Customize',
		src: '/assets/images/carousel/carousel-02.jpg',
		href: '#',
	},
	{
		id: '3',
		heading: 'Download Salesforce Today',
		description: 'Get the Salesforce mobile app and work from anywhere.',
		buttonLabel: 'Download',
		src: '/assets/images/carousel/carousel-03.jpg',
		href: '#',
	},
	{
		id: '4',
		heading: 'Explore Lightning',
		description: 'Experience the new Lightning interface.',
		buttonLabel: 'Explore',
		src: '/assets/images/carousel/carousel-02.jpg',
		href: '#',
	},
];

// Twelve items so three per panel makes four panels, with a unique id for each
const twelveItems: CarouselItemData[] = Array.from(
	{ length: 12 },
	(_, index) => ({
		...sampleItems[index % sampleItems.length],
		id: `${index + 1}`,
		heading: `${sampleItems[index % sampleItems.length].heading} (${index + 1})`,
	})
);

const meta = {
	title: 'Components/Carousel',
	tags: ['controls'],
	component: Carousel,
	decorators: [iconSettingsDecorator],
	args: {
		items: sampleItems,
		onItemClick: fn(),
	},
	argTypes: {
		hasAutoplay: { control: { type: 'boolean' } },
		hasPreviousNextPanelNavigation: { control: { type: 'boolean' } },
		isInfinite: { control: { type: 'boolean' } },
		itemsPerPanel: { control: { type: 'number' } },
		autoplayInterval: { control: { type: 'number' } },
		onItemClick: { control: false },
	},
} satisfies Meta<typeof Carousel>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Default carousel */
export const Default: Story = {};

/** With navigation arrows */
export const WithNavigation: Story = {
	args: { hasPreviousNextPanelNavigation: true },
};

/** With autoplay */
export const WithAutoplay: Story = {
	args: { hasAutoplay: true, isInfinite: true, autoplayInterval: 3000 },
};

/** With autoplay and navigation */
export const WithAutoplayAndNavigation: Story = {
	args: {
		hasAutoplay: true,
		hasPreviousNextPanelNavigation: true,
		autoplayInterval: 4000,
	},
};

/** Infinite loop */
export const InfiniteLoop: Story = {
	args: { hasPreviousNextPanelNavigation: true, isInfinite: true },
};

/** Three items per panel */
export const ThreeItemsPerPanel: Story = {
	args: {
		items: twelveItems,
		itemsPerPanel: 3,
		hasPreviousNextPanelNavigation: true,
	},
};

/** Formatted text in the headings */
export const FormattedHeading: Story = {
	render: () => <FormattedHeadingExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(formattedHeadingSource),
};

/** Controlled carousel */
export const Controlled: Story = {
	render: () => <ControlledExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(controlledSource),
};

// ============================================
// Site examples
// ============================================

export const ThreeItems: Story = {
	render: () => <ThreeItemsExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(threeItemsSource),
};

export const DefaultLLM: Story = {
	name: 'Default (LLM)',
	render: () => <DefaultExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(defaultSource),
};

export const DefaultWithNavigation: Story = {
	render: () => <DefaultWithNavigationExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(defaultWithNavigationSource),
};
