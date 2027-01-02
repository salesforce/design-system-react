import { Fragment } from 'react';

import {
	Button,
	ButtonGroup,
	MenuDropdown,
	PageHeader,
	PageHeaderControl,
} from '@salesforce/design-system-react';

export default function RelatedListPageHeader() {
	const actions = () => (
		<PageHeaderControl>
			<ButtonGroup variant="list" id="button-group-page-header-actions">
				<Button label="Add Contact" variant="neutral" />
				<MenuDropdown
					assistiveText={{
						icon: 'More Options',
					}}
					buttonVariant="icon"
					iconCategory="utility"
					iconName="down"
					iconVariant="border-filled"
					id="page-header-related-list-add-contact-dropdown"
					openOn="click"
					align="right"
					options={[
						{
							label: 'Refresh List',
							value: 'A0',
						},
						{
							label: 'Duplicate Selected Leads',
							value: 'B0',
						},
						{
							label: 'Disabled Selected Leads',
							value: 'C0',
						},
					]}
				/>
			</ButtonGroup>
		</PageHeaderControl>
	);

	const controls = () => (
		<Fragment>
			<PageHeaderControl>
				<MenuDropdown
					align="right"
					assistiveText={{ icon: 'Change view' }}
					iconCategory="utility"
					iconName="settings"
					iconVariant="more"
					id="content-right-dropdown"
					options={[
						{ label: 'Menu Item One', value: 'A0' },
						{ label: 'Menu Item Two', value: 'B0' },
						{ label: 'Menu Item Three', value: 'C0' },
						{ type: 'divider' },
						{ label: 'Menu Item Four', value: 'D0' },
					]}
					trigger={
						<Button
							assistiveText={{ icon: 'Change view' }}
							iconCategory="utility"
							iconName="table"
							iconVariant="more"
							variant="icon"
						/>
					}
				/>
			</PageHeaderControl>
			<PageHeaderControl>
				<ButtonGroup variant="list" id="button-group-page-header-controls">
					<Button
						iconCategory="utility"
						iconName="chart"
						variant="icon"
						iconVariant="border-filled"
						assistiveText={{ icon: 'Chart' }}
					/>
					<Button
						iconCategory="utility"
						iconName="filterList"
						variant="icon"
						iconVariant="border-filled"
						assistiveText={{ icon: 'Filter List' }}
					/>
					<MenuDropdown
						align="right"
						assistiveText={{ icon: 'List View Controls' }}
						iconCategory="utility"
						iconName="sort"
						iconVariant="more"
						id="content-right-dropdown-2"
						options={[
							{ label: 'Menu Item One', value: 'A0' },
							{ label: 'Menu Item Two', value: 'B0' },
							{ label: 'Menu Item Three', value: 'C0' },
							{ type: 'divider' },
							{ label: 'Menu Item Four', value: 'D0' },
						]}
					/>
				</ButtonGroup>
			</PageHeaderControl>
		</Fragment>
	);

	const trail = [
		<a key="accounts" href="#accounts">
			Accounts
		</a>,
		<a key="company-one" href="#company-one">
			Company One
		</a>,
	];

	return (
		<PageHeader
			info="10 items • sorted by name"
			actions={actions()}
			controls={controls()}
			title="Contacts (will truncate)"
			trail={trail}
			variant="related-list"
		/>
	);
}
