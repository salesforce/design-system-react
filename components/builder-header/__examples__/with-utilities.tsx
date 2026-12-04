import BuilderHeader from '@salesforce/design-system-react/components/builder-header';
import BuilderHeaderNav from '@salesforce/design-system-react/components/builder-header/nav';
import BuilderHeaderNavDropdown from '@salesforce/design-system-react/components/builder-header/nav-dropdown';
import BuilderHeaderNavLink from '@salesforce/design-system-react/components/builder-header/nav-link';
import BuilderHeaderUtilities from '@salesforce/design-system-react/components/builder-header/utilities';

export default function BuilderHeaderWithUtilities() {
	return (
		<BuilderHeader
			assistiveText={{ backIcon: 'Back', helpIcon: 'Help', icon: 'Builder' }}
			labels={{
				back: 'Back',
				help: 'Help',
				pageType: 'Page Type',
				title: 'App Name',
			}}
			style={{ position: 'relative' }}
			events={{
				onClickBack: () => {},
				onClickHelp: () => {},
			}}
		>
			<BuilderHeaderNav>
				<BuilderHeaderNavLink
					assistiveText={{ icon: 'Link' }}
					iconCategory="utility"
					iconName="settings"
					label="Link"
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
				/>
			</BuilderHeaderNav>
			<BuilderHeaderUtilities>
				<BuilderHeaderNavLink
					iconCategory="utility"
					iconName="back"
					label="Back"
					onClick={() => {}}
				/>
				<BuilderHeaderNavDropdown
					assistiveText={{ icon: 'Dropdown' }}
					iconCategory="utility"
					iconName="help"
					id="utilities-dropdown"
					label="Help"
					menuPosition="overflowBoundaryElement"
					options={[
						{
							label: 'Builder Help',
							value: 'A0',
							leftIcon: { name: 'help', category: 'utility' },
						},
						{
							label: 'Keyboard Shortcuts',
							value: 'B0',
							leftIcon: { name: 'keyboard_dismiss', category: 'utility' },
						},
					]}
					onSelect={() => {}}
					width="x-small"
				/>
			</BuilderHeaderUtilities>
		</BuilderHeader>
	);
}
