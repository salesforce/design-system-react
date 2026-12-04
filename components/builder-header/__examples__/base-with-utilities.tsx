import BuilderHeader from '@salesforce/design-system-react/components/builder-header';
import BuilderHeaderNav from '@salesforce/design-system-react/components/builder-header/nav';
import BuilderHeaderNavDropdown from '@salesforce/design-system-react/components/builder-header/nav-dropdown';
import BuilderHeaderNavLink from '@salesforce/design-system-react/components/builder-header/nav-link';
import BuilderHeaderUtilities from '@salesforce/design-system-react/components/builder-header/utilities';

export default function BuilderHeaderBaseWithUtilities() {
	return (
		<BuilderHeader
			assistiveText={{
				icon: 'Builder',
				backIcon: 'Back',
				helpIcon: 'Help',
			}}
			events={{
				onClickBack: () => {},
				onClickHelp: () => {},
			}}
			labels={{
				back: 'Back',
				help: 'Help',
				pageType: 'Page Type',
				title: 'App Name',
			}}
			style={{ position: 'relative' }}
		>
			<BuilderHeaderNav>
				<BuilderHeaderNavLink
					assistiveText={{ icon: 'Link' }}
					iconCategory="utility"
					iconName="settings"
					label="Link"
					onClick={() => {}}
				/>
				<BuilderHeaderNavDropdown
					assistiveText={{ icon: 'Dropdown' }}
					iconCategory="utility"
					iconName="page"
					id="dropdown"
					label="Dropdown"
					options={[
						{ label: 'Menu Item One', value: 'A0' },
						{ label: 'Menu Item Two', value: 'B0' },
					]}
					onSelect={() => {}}
				/>
			</BuilderHeaderNav>
			<BuilderHeaderUtilities>
				<BuilderHeaderNavLink
					assistiveText={{ icon: 'Back' }}
					iconCategory="utility"
					iconName="back"
					label="Back"
					onClick={() => {}}
				/>
				<BuilderHeaderNavDropdown
					assistiveText={{ icon: 'Dropdown' }}
					iconCategory="utility"
					iconName="help"
					id="dropdown"
					label="Help"
					menuPosition="overflowBoundaryElement"
					options={[
						{
							label: 'Builder Help',
							value: 'A0',
							leftIcon: {
								name: 'help',
								category: 'utility',
							},
						},
						{
							label: 'Keyboard Shortcuts',
							value: 'B0',
							leftIcon: {
								name: 'keyboard_dismiss',
								category: 'utility',
							},
						},
					]}
					onSelect={() => {}}
					width="x-small"
				/>
			</BuilderHeaderUtilities>
		</BuilderHeader>
	);
}
