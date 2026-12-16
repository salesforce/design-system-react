/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { fn } from 'storybook/test';

import InputSearch from '../search';
import IconSettings from '../../icon-settings';
import { recipeParameters } from '../../../.storybook/recipe';
import SearchClearableExample from '../__examples__/search-clearable';
import searchClearableSource from '../__examples__/search-clearable?raw';
import SearchControlledExample from '../__examples__/search-controlled';
import searchControlledSource from '../__examples__/search-controlled?raw';

// Decorators are typed constants: an inline one makes `satisfies Meta` infer
// `never` for union props.
const iconSettingsDecorator: Decorator = (Story) => (
	<IconSettings iconPath="/assets/icons">
		<div className="slds-p-around_medium" style={{ maxWidth: '400px' }}>
			<Story />
		</div>
	</IconSettings>
);

const meta = {
	title: 'Components/Search',
	// The sidebar shows a Controls icon; recipe stories swap it for a code icon.
	tags: ['controls'],
	component: InputSearch,
	decorators: [iconSettingsDecorator],
	args: { onChange: fn(), onSearch: fn() },
	argTypes: {
		onChange: { control: false },
		onSearch: { control: false },
		clearable: {
			control: 'boolean',
		},
		disabled: {
			control: 'boolean',
		},
	},
	// `value` is controlled: a change updates the story's `value` arg.
	render: function Render(args) {
		const [, updateArgs] = useArgs();
		return (
			<InputSearch
				{...args}
				onChange={(event, data) => {
					updateArgs({ value: data.value });
					args.onChange?.(event, data);
				}}
			/>
		);
	},
} satisfies Meta<typeof InputSearch>;

export default meta;
type Story = StoryObj<typeof meta>;

// Base search
export const Base: Story = {
	args: {
		id: 'base-search',
		placeholder: 'Search Salesforce',
		assistiveText: { label: 'Search' },
	},
};

// With clearable button
export const Clearable: Story = {
	render: () => <SearchClearableExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(searchClearableSource),
};

// With label
export const WithLabel: Story = {
	args: {
		id: 'labeled-search',
		label: 'Search Contacts',
		placeholder: 'Enter name or email',
	},
};

// Disabled state
export const Disabled: Story = {
	args: {
		id: 'disabled-search',
		placeholder: 'Search disabled',
		assistiveText: { label: 'Search' },
		disabled: true,
		onSearch: undefined,
	},
};

// With controlled value
export const Controlled: Story = {
	render: () => <SearchControlledExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(searchControlledSource),
};

// Moved from search/SearchInput.stories.jsx, which shared this title.
export const Standard: Story = {
	args: {
		assistiveText: { label: 'Search' },
		id: 'search-standard',
		placeholder: 'Search',
		name: 'search-input',
	},
};
