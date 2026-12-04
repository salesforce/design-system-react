import { Fragment, useState } from 'react';
import Button from '@salesforce/design-system-react/components/button';
import Dropdown from '@salesforce/design-system-react/components/menu-dropdown';
import Icon from '@salesforce/design-system-react/components/icon';
import PageHeaderControl from '@salesforce/design-system-react/components/page-header/control';
import SplitView from '@salesforce/design-system-react/components/split-view';
import SplitViewHeader from '@salesforce/design-system-react/components/split-view/header';
import SplitViewListbox, {
	type SplitViewListboxRenderListItemData,
} from '@salesforce/design-system-react/components/split-view/listbox';

const SORT_OPTIONS = {
	UP: 'up',
	DOWN: 'down',
} as const;

const listOptions = [
	{
		id: '001',
		name: 'Riley Shultz',
		ranking: '99',
		company: 'Biotech, Inc.',
		status: 'Nurturing',
	},
	{
		id: '002',
		name: 'Jason A. - VP of Sales',
		ranking: '92',
		company: 'Case Management Solutions',
		status: 'Contacted',
	},
	{
		id: '003',
		name: 'Josh Smith',
		ranking: '90',
		company: 'Acme, Inc.',
		status: 'Contacted',
	},
	{
		id: '004',
		name: 'Bobby Tree',
		ranking: '89',
		company: 'Salesforce, Inc.',
		status: 'Closing',
	},
	{
		id: '005',
		name: 'Riley Shultz',
		ranking: '74',
		company: 'Tesla',
		status: 'Contacted',
	},
];

const headerActions = () => (
	<PageHeaderControl>
		<Dropdown
			id="header-nav-right-more"
			align="right"
			assistiveText={{ icon: 'More Options' }}
			iconCategory="utility"
			iconName="down"
			iconVariant="border-filled"
			options={[
				{ label: 'Menu Item One', value: 'A0' },
				{ label: 'Menu Item Two', value: 'B0' },
			]}
		/>
	</PageHeaderControl>
);

// MenuDropdown selection is controlled, so the view switcher keeps its own state.
const DisplayAsDropdown = () => {
	const [value, setValue] = useState('B0');
	return (
		<Dropdown
			id="header-right-refresh"
			assistiveText={{ icon: 'Checkmark with right icon' }}
			buttonVariant="icon"
			checkmark
			iconCategory="utility"
			iconName="side_list"
			iconSize="large"
			iconVariant="more"
			align="right"
			onSelect={(event, data) => {
				if (typeof data.value === 'string') setValue(data.value);
			}}
			options={[
				{ label: 'Display As', type: 'header' },
				{
					label: 'Table View',
					value: 'A0',
					rightIcon: {
						category: 'utility',
						name: 'table',
					},
				},
				{
					label: 'List View',
					value: 'B0',
					rightIcon: {
						category: 'utility',
						name: 'side_list',
					},
				},
			]}
			value={value}
		/>
	);
};

const headerControls = () => (
	<Fragment>
		<PageHeaderControl>
			<DisplayAsDropdown />
		</PageHeaderControl>
		<PageHeaderControl>
			<Button
				assistiveText={{ icon: 'Refresh' }}
				iconCategory="utility"
				iconName="refresh"
				iconVariant="border"
				variant="icon"
			/>
		</PageHeaderControl>
	</Fragment>
);

const headerTitle = (
	<div className="slds-media__body">
		<h1 className="slds-text-heading_small slds-text-color_default slds-p-right_x-small">
			<Dropdown
				id="header-title-leads"
				options={[
					{ label: 'Menu Item One', value: 'A0' },
					{ label: 'Menu Item Two', value: 'B0' },
					{ label: 'Menu Item Three', value: 'C0' },
					{ type: 'divider' },
					{ label: 'Menu Item Four', value: 'D0' },
				]}
				trigger={
					<Button
						className="slds-button_reset slds-type-focus"
						iconCategory="utility"
						iconName="down"
						iconPosition="right"
						label="My Leads"
						variant="base"
					/>
				}
			/>
		</h1>
	</div>
);

/**
 * Custom list item
 * @param props
 */
const renderListItem = ({
	item,
}: SplitViewListboxRenderListItemData<(typeof listOptions)[number]>) => (
	<div>
		<Icon
			category="action"
			name={item.status === 'Contacted' ? 'check' : 'call'}
			size="x-small"
		/>
		<span className="slds-text-heading_small slds-m-left_medium">
			{item.name}
		</span>
	</div>
);

export default function SplitViewCustomListItem() {
	const [options, setOptions] = useState(listOptions);
	const [selected, setSelected] = useState<(string | number)[]>([
		listOptions[listOptions.length - 2].id,
	]);
	const [unread, setUnread] = useState<(string | number)[]>([
		listOptions[0].id,
		listOptions[2].id,
	]);
	const [sortDirection, setSortDirection] = useState<'up' | 'down'>(
		SORT_OPTIONS.DOWN
	);

	const sortList = () => {
		const nextDirection =
			sortDirection === SORT_OPTIONS.DOWN ? SORT_OPTIONS.UP : SORT_OPTIONS.DOWN;

		setOptions(
			[...options].sort((a, b) =>
				nextDirection === SORT_OPTIONS.DOWN
					? a.name.localeCompare(b.name)
					: b.name.localeCompare(a.name)
			)
		);
		setSortDirection(nextDirection);
	};

	// For multiple elements you need to pass an array in order for the scrolling to in the SplitViewList to work.
	// React also requires a key prop on each items [React Lists and Keys](https://reactjs.org/docs/lists-and-keys.html#keys).
	const masterView = [
		<SplitViewHeader
			key="1"
			actions={headerActions()}
			controls={headerControls()}
			icon={
				<Icon
					assistiveText={{ label: 'User' }}
					category="standard"
					name="lead"
				/>
			}
			info="42 items • Updated just now"
			title={headerTitle}
			variant="object-home"
		/>,
		<SplitViewListbox
			key="2"
			labels={{
				header: 'Lead Score',
			}}
			sortDirection={sortDirection}
			options={options}
			events={{
				onSort: sortList,
				onSelect: (event, { selection, item }) => {
					setUnread(unread.filter((id) => id !== item?.id));
					setSelected(selection);
				},
			}}
			selection={selected}
			unread={unread}
			renderListItem={renderListItem}
		/>,
	];

	const selectedOptions = options.filter((option) =>
		selected.includes(option.id)
	);

	const detailView = selected.length ? (
		selectedOptions.map((item) => (
			<dl
				key={item.id}
				className="slds-box slds-m-left_medium slds-m-bottom_medium slds-list_horizontal slds-wrap"
			>
				<dt
					className="slds-item_label slds-text-color_weak slds-truncate"
					title="Name"
				>
					Name:
				</dt>
				<dd className="slds-item_detail slds-truncate" title={item.name}>
					{item.name}
				</dd>
				<dt
					className="slds-item_label slds-text-color_weak slds-truncate"
					title="Value"
				>
					Value:
				</dt>
				<dd className="slds-item_detail slds-truncate" title={item.ranking}>
					{item.ranking}
				</dd>
				<dt
					className="slds-item_label slds-text-color_weak slds-truncate"
					title="Company"
				>
					Company:
				</dt>
				<dd className="slds-item_detail slds-truncate" title={item.company}>
					{item.company}
				</dd>
				<dt
					className="slds-item_label slds-text-color_weak slds-truncate"
					title="Status"
				>
					Status:
				</dt>
				<dd className="slds-item_detail slds-truncate" title={item.status}>
					{item.status}
				</dd>
			</dl>
		))
	) : (
		<div />
	);

	return (
		<div style={{ height: '90vh' }}>
			<SplitView id="custom-example" master={masterView} detail={detailView} />
		</div>
	);
}
