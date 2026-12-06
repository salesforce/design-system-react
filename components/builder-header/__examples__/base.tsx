import {
	BuilderHeader,
	BuilderHeaderNav,
	BuilderHeaderNavDropdown,
	BuilderHeaderNavLink,
} from '@salesforce/design-system-react';

export default function BuilderHeaderBase() {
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
		</BuilderHeader>
	);
}
