import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import IconSettings from '../../icon-settings';
import VerticalNavigation from '../';
import { recipeParameters } from '../../../.storybook/recipe';
import DefaultExample from '../__examples__/default';
import defaultSource from '../__examples__/default?raw';
import IconsExample from '../__examples__/icons';
import iconsSource from '../__examples__/icons?raw';
import NotificationsExample from '../__examples__/notifications';
import notificationsSource from '../__examples__/notifications?raw';

const categories = [
	{
		id: 'reports',
		label: 'Reports',
		items: [
			{ id: 'recent', label: 'Recent', url: '#recent' },
			{ id: 'created-by-me', label: 'Created by Me', url: '#created' },
			{ id: 'private', label: 'Private Reports', url: '#private' },
			{ id: 'public', label: 'Public Reports', url: '#public' },
			{ id: 'all', label: 'All Reports', url: '#all' },
		],
	},
	{
		id: 'folders',
		label: 'Folders',
		items: [
			{
				id: 'created-by-me-folders',
				label: 'Created by Me',
				url: '#my-folders',
			},
			{ id: 'shared', label: 'Shared with Me', url: '#shared' },
			{ id: 'all-folders', label: 'All Folders', url: '#all-folders' },
		],
	},
];

const iconSettingsDecorator: Decorator = (Story) => (
	<div className="slds-p-around_medium" style={{ maxWidth: '320px' }}>
		<IconSettings iconPath="/assets/icons">
			<Story />
		</IconSettings>
	</div>
);

const meta = {
	title: 'Components/VerticalNavigation',
	tags: ['controls'],
	component: VerticalNavigation,
	decorators: [iconSettingsDecorator],
	args: {
		categories,
		selectedId: 'recent',
		onSelect: () => {},
	},
	argTypes: {
		onSelect: { control: false },
	},
	// VerticalNavigation is controlled: keep `selectedId` in args and update it in `onSelect`.
	render: function Render(args) {
		const [, updateArgs] = useArgs();
		return (
			<VerticalNavigation
				{...args}
				onSelect={(event, { item }) => {
					event.preventDefault();
					updateArgs({ selectedId: item.id });
				}}
			/>
		);
	},
} satisfies Meta<typeof VerticalNavigation>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default navigation
export const Default: Story = {};

// Interactive example
export const Interactive: Story = {};

// Single category
export const SingleCategory: Story = {
	args: {
		categories: [categories[0]],
	},
};

// Multiple categories
export const MultipleCategories: Story = {
	args: {
		categories: [
			...categories,
			{
				id: 'dashboards',
				label: 'Dashboards',
				items: [
					{
						id: 'my-dashboards',
						label: 'My Dashboards',
						url: '#my-dashboards',
					},
					{
						id: 'shared-dashboards',
						label: 'Shared Dashboards',
						url: '#shared-dashboards',
					},
				],
			},
		],
	},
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

export const ItemsWithIcons: Story = {
	render: () => <IconsExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(iconsSource),
};

export const ItemsWithNotifications: Story = {
	render: () => <NotificationsExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(notificationsSource),
};
