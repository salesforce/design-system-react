import {
	Button,
	ButtonGroup,
	MenuDropdown,
	Icon,
	PageHeader,
	PageHeaderControl,
} from '@salesforce/design-system-react';

export default function SetupPageHeader() {
	const actions = () => (
		<PageHeaderControl>
			<ButtonGroup
				className="slds-align-middle"
				variant="list"
				id="button-group-page-header-actions"
			>
				<Button label="Create" />
				<MenuDropdown
					align="right"
					assistiveText={{ icon: 'More Options' }}
					iconCategory="utility"
					iconName="down"
					iconVariant="border-filled"
					id="page-header-setup-dropdown-actions"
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
	);

	return (
		<PageHeader
			icon={
				<Icon
					assistiveText={{
						label: 'Home',
					}}
					category="standard"
					name="home"
					style={{
						backgroundColor: '#ea7600',
						fill: '#ffffff',
					}}
					title="Home"
				/>
			}
			actions={actions()}
			title="Home"
			trail={[
				<a key="setup" href="#setup">
					Setup
				</a>,
			]}
			variant="object-home"
		/>
	);
}
