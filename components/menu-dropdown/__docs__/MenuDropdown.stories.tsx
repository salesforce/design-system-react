/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import MenuDropdown, {
	type MenuDropdownOption,
	type MenuDropdownValue,
} from '../index';
import IconSettings from '../../icon-settings';
import Button from '../../button';
import Tooltip from '../../tooltip';
// eslint-disable-next-line camelcase
import UNSAFE_DirectionSettings from '../../utilities/UNSAFE_direction';

// Re-export nubbin positions from the component
const DropdownNubbinPositions = [
	'top left',
	'top',
	'top right',
	'bottom left',
	'bottom',
	'bottom right',
] as const;

const options: MenuDropdownOption[] = [
	{
		className: 'custom-li-class',
		divider: 'bottom',
		label: 'A Header',
		type: 'header',
	},
	{ disabled: true, label: 'An option that is Super Super Long', value: 'A0' },
	{ label: 'Custom Class', className: 'custom-item-class', value: 'classssss' },
	{
		href: 'http://sfdc.co/',
		id: 'custom-li-id',
		label: 'Has a value',
		leftIcon: {
			name: 'settings',
			category: 'utility',
		},
		rightIcon: {
			name: 'settings',
			category: 'utility',
		},
		type: 'item',
		value: 'B0',
	},
	{
		type: 'divider',
	},
	{ label: 'C Option', value: 'C0' },
	{ label: 'D Option', value: 'D0' },
	{ label: 'E Option', value: 'E0' },
	{ label: 'A1 Option', value: 'A1' },
	{ label: 'B2 Option', value: 'B1' },
	{ label: 'C2 Option', value: 'C1' },
	{ label: 'D2 Option', value: 'D1' },
	{ label: 'E2 Option Super Super Long', value: 'E1' },
];

const meta: Meta<typeof MenuDropdown> = {
	title: 'Components/MenuDropdown',
	component: MenuDropdown,
	decorators: [
		(Story) => (
			<div className="slds-p-around_medium slds-text-align_center">
				<IconSettings iconPath="/assets/icons">
					<Story />
				</IconSettings>
			</div>
		),
	],
	parameters: {
		docs: {
			description: {
				component:
					'The MenuDropdown component is a variant of the Lightning Design System Menu component. It provides a dropdown menu triggered by a button.',
			},
		},
	},
	argTypes: {
		align: {
			control: 'select',
			options: ['center', 'left', 'right'],
			description:
				'Aligns the menu center, right, or left respective to the trigger',
		},
		buttonVariant: {
			control: 'select',
			options: ['base', 'neutral', 'brand', 'destructive', 'icon'],
		},
		iconSize: {
			control: 'select',
			options: ['xx-small', 'x-small', 'small', 'medium', 'large'],
		},
		iconVariant: {
			control: 'select',
			options: [
				'bare',
				'bare-inverse',
				'container',
				'border',
				'border-filled',
				'border-inverse',
				'more',
			],
		},
		openOn: {
			control: 'select',
			options: ['click', 'hover', 'hybrid'],
		},
		width: {
			control: 'select',
			options: ['xx-small', 'x-small', 'small', 'medium', 'large'],
		},
	},
};

export default meta;
type Story = StoryObj<typeof MenuDropdown>;

// Base story
export const Base: Story = {
	args: {
		align: 'right',
		id: 'base-dropdown',
		label: 'Dropdown Click',
		options,
	},
};

// Center aligned
export const CenterAligned: Story = {
	args: {
		align: 'center',
		id: 'center-dropdown',
		label: 'Center Aligned',
		options,
	},
};

// With icon
export const WithIcon: Story = {
	args: {
		align: 'right',
		id: 'icon-dropdown',
		label: 'Dropdown with Icon',
		iconCategory: 'utility',
		iconName: 'down',
		iconPosition: 'right',
		options,
	},
};

// Hover trigger
export const HoverTrigger: Story = {
	args: {
		assistiveText: { icon: 'Icon More large' },
		buttonVariant: 'icon',
		iconCategory: 'utility',
		iconName: 'settings',
		iconVariant: 'more',
		id: 'hover-dropdown',
		openOn: 'hover',
		options,
	},
};

// With checkmark
export const WithCheckmark: Story = {
	render: () => {
		const CheckmarkDropdown = () => {
			const [value, setValue] = useState<MenuDropdownValue | undefined>('C0');
			return (
				<MenuDropdown
					assistiveText={{ icon: 'More Options' }}
					buttonVariant="icon"
					checkmark
					iconCategory="utility"
					iconName="down"
					iconVariant="border-filled"
					id="checkmark-dropdown"
					onSelect={(event, data) => {
						setValue(data.value);
					}}
					options={options}
					value={value}
				/>
			);
		};
		return <CheckmarkDropdown />;
	},
};

// Multiple selection
export const MultipleSelection: Story = {
	render: () => {
		const MultipleDropdown = () => {
			const [values, setValues] = useState<MenuDropdownValue | undefined>([
				'C0',
				'D0',
			]);
			return (
				<MenuDropdown
					assistiveText={{ icon: 'More Options' }}
					buttonVariant="icon"
					checkmark
					iconCategory="utility"
					iconName="down"
					iconVariant="border-filled"
					id="multiple-dropdown"
					multiple
					onSelect={(event, data) => {
						setValues(data.value);
					}}
					options={options}
					value={values}
				/>
			);
		};
		return <MultipleDropdown />;
	},
};

// Custom trigger
export const CustomTrigger: Story = {
	args: {
		id: 'custom-trigger-dropdown',
		options,
	},
	render: (args) => (
		<MenuDropdown
			{...args}
			trigger={
				<Button
					assistiveText={{ icon: 'Custom Dropdown Trigger' }}
					iconCategory="utility"
					iconName="settings"
				/>
			}
		/>
	),
};

// Inline (relative position)
export const RenderInline: Story = {
	args: {
		align: 'right',
		id: 'inline-dropdown',
		label: 'Inline Dropdown',
		menuPosition: 'relative',
		options,
	},
};

// Menu items with tooltips. `tooltipMenuItem` is the Tooltip template; an
// option's `tooltipContent` opts that item in.
export const WithTooltips: Story = {
	args: {
		align: 'right',
		id: 'tooltips-dropdown',
		isOpen: true,
		label: 'Dropdown with Tooltips',
		menuPosition: 'relative',
		options: [
			{ label: 'Menu Item One', value: 'A0' },
			{
				label: 'Menu Item Two',
				value: 'B0',
				tooltipContent: 'Just a friendly tooltip',
			},
			{ label: 'Menu Item Three', value: 'C0' },
		],
		tooltipMenuItem: <Tooltip />,
	},
};

// With nubbins
export const WithNubbins: Story = {
	render: () => (
		<div className="slds-grid slds-wrap">
			{DropdownNubbinPositions.map((position) => (
				<div
					className="slds-col slds-size_1-of-3"
					key={`nubbin-${position.replace(' ', '-')}`}
					style={{ minHeight: '300px', padding: '20px' }}
				>
					<MenuDropdown
						id={`nubbin-${position.replace(' ', '-')}`}
						menuPosition="relative"
						nubbinPosition={position}
						options={options.slice(0, 5)}
						trigger={
							<Button
								variant="icon"
								iconVariant="container"
								iconCategory="utility"
								iconName="settings"
								label={position}
							/>
						}
					/>
				</div>
			))}
		</div>
	),
};

// Inverse icon variants, for icon buttons on dark backgrounds
export const InverseIconVariants: Story = {
	decorators: [
		(Story) => (
			<div
				className="slds-p-around_medium"
				style={{ backgroundColor: '#16325c' }}
			>
				<IconSettings iconPath="/assets/icons">
					<Story />
				</IconSettings>
			</div>
		),
	],
	render: () => (
		<div className="slds-grid slds-gutters">
			{(['bare-inverse', 'border-inverse'] as const).map((iconVariant) => (
				<div className="slds-col slds-grow-none" key={iconVariant}>
					<MenuDropdown
						assistiveText={{ icon: `More Options (${iconVariant})` }}
						buttonVariant="icon"
						iconCategory="utility"
						iconName="down"
						iconVariant={iconVariant}
						id={`icon-variant-${iconVariant}`}
						options={options}
					/>
				</div>
			))}
		</div>
	),
};

// Icon sizes. `xx-small` sizes the button container, so it needs an `iconVariant`.
export const IconSizes: Story = {
	render: () => (
		<div className="slds-grid slds-gutters slds-grid_vertical-align-center">
			{(['xx-small', 'x-small', 'small', 'medium', 'large'] as const).map(
				(iconSize) => (
					<div className="slds-col slds-grow-none" key={iconSize}>
						<MenuDropdown
							assistiveText={{ icon: `More Options (${iconSize})` }}
							buttonVariant="icon"
							iconCategory="utility"
							iconName="down"
							iconSize={iconSize}
							iconVariant="border-filled"
							id={`icon-size-${iconSize}`}
							options={options}
						/>
					</div>
				)
			)}
		</div>
	),
};

// Right-to-left
export const RightToLeft: Story = {
	render: () => (
		<UNSAFE_DirectionSettings.Provider value="rtl">
			<div dir="rtl">
				<MenuDropdown
					align="right"
					id="rtl-dropdown"
					label="RTL Dropdown"
					iconCategory="utility"
					iconName="down"
					iconPosition="right"
					options={options}
				/>
			</div>
		</UNSAFE_DirectionSettings.Provider>
	),
};

// Controlled dropdown
export const Controlled: Story = {
	render: () => {
		const ControlledDropdown = () => {
			const [isOpen, setIsOpen] = useState(false);

			return (
				<div className="slds-grid">
					<div className="slds-col slds-m-right_medium">
						<MenuDropdown
							align="right"
							id="controlled-dropdown"
							isOpen={isOpen}
							label="Controlled Dropdown"
							onRequestClose={() => setIsOpen(false)}
							onRequestOpen={() => setIsOpen(true)}
							options={options}
						/>
					</div>
					<div className="slds-col">
						<Button
							label="Force Open"
							onClick={() => setIsOpen(true)}
							className="slds-m-right_small"
						/>
						<Button label="Force Close" onClick={() => setIsOpen(false)} />
					</div>
				</div>
			);
		};
		return <ControlledDropdown />;
	},
};

// Icon button variant
export const IconButton: Story = {
	args: {
		assistiveText: { icon: 'More Options' },
		buttonVariant: 'icon',
		iconCategory: 'utility',
		iconName: 'down',
		iconVariant: 'border-filled',
		id: 'icon-button-dropdown',
		options,
	},
};

// Inverse variant
export const Inverse: Story = {
	args: {
		id: 'inverse-dropdown',
		inverse: true,
		label: 'Inverse Dropdown',
		options,
	},
	decorators: [
		(Story) => (
			<div
				className="slds-p-around_medium"
				style={{ backgroundColor: '#16325c' }}
			>
				<IconSettings iconPath="/assets/icons">
					<Story />
				</IconSettings>
			</div>
		),
	],
	render: (args) => <MenuDropdown {...args} buttonInverse />,
};
