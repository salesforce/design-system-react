import { Fragment, useState } from 'react';

import {
	Button,
	ButtonGroup,
	ButtonStateful,
	MenuDropdown,
	Icon,
	PageHeader,
	PageHeaderControl,
} from '@salesforce/design-system-react';

export default function RecordHomePageHeader() {
	const [isFollowing, setIsFollowing] = useState(false);
	const actions = () => (
		<Fragment>
			<PageHeaderControl>
				<ButtonStateful
					key="PageHeaderFollowButton"
					isActive={isFollowing}
					onClick={(event, data) => setIsFollowing(data.isActive)}
					iconSize="medium"
					stateOne={{ iconName: 'add', label: 'Follow' }}
					stateTwo={{ iconName: 'check', label: 'Following' }}
					stateThree={{ iconName: 'close', label: 'Unfollow' }}
				/>
			</PageHeaderControl>
			<PageHeaderControl>
				<ButtonGroup variant="list" id="button-group-page-header-actions">
					<Button label="Edit" />
					<Button label="Delete" />
					<Button label="Clone" />
					<MenuDropdown
						align="right"
						assistiveText={{ icon: 'More Options' }}
						iconCategory="utility"
						iconName="down"
						iconVariant="border-filled"
						id="dropdown-record-home-example"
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

	const details = [
		{
			label: 'Field 1',
			content:
				'Description that demonstrates truncation with content. Description that demonstrates truncation with content.',
			truncate: true,
		},
		{ label: 'Field 2', content: 'Multiple Values' },
		{
			label: 'Field 3',
			content: <a href="#link">Hyperlink</a>,
		},
		{
			label: 'Field 4',
			content: 'Description (2-line truncation)',
			truncate: true,
		},
	];

	return (
		<PageHeader
			details={details}
			icon={
				<Icon
					assistiveText={{ label: 'User' }}
					category="standard"
					name="opportunity"
				/>
			}
			label="Record Type"
			actions={actions()}
			title="Record Title"
			variant="record-home"
		/>
	);
}
