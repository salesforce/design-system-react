import Button from '@salesforce/design-system-react/components/button';
import ButtonGroup from '@salesforce/design-system-react/components/button-group';
import Dropdown from '@salesforce/design-system-react/components/menu-dropdown';
import Icon from '@salesforce/design-system-react/components/icon';
import PageHeader from '@salesforce/design-system-react/components/page-header';
import PageHeaderControl from '@salesforce/design-system-react/components/page-header/control';

export default function SetupPageHeader() {
	const actions = () => (
		<PageHeaderControl>
			<ButtonGroup
				className="slds-align-middle"
				variant="list"
				id="button-group-page-header-actions"
			>
				<Button label="Create" />
				<Dropdown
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
