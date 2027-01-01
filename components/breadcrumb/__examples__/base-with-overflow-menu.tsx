import { Breadcrumb, MenuDropdown } from '@salesforce/design-system-react';

const trail = [
	<a key="entity" href="#entity">
		Parent Entity
	</a>,
	<a key="record" href="#record">
		Parent Record Name
	</a>,
];

// `overflowDropdownMenu` takes a MenuDropdown that holds the hidden crumbs.
const BaseWithOverflowMenu = () => (
	<Breadcrumb
		id="ADFA34_"
		assistiveText={{ label: 'Breadcrumb with overflow menu' }}
		overflowDropdownMenu={
			<MenuDropdown
				assistiveText={{ icon: 'More Options' }}
				iconCategory="utility"
				iconName="down"
				iconVariant="border-filled"
				options={[
					{ label: 'Menu Item One', value: 'A0' },
					{ label: 'Menu Item Two', value: 'B0' },
					{ label: 'Menu Item Three', value: 'C0' },
					{ label: 'Menu Item Four', value: 'D0' },
				]}
			/>
		}
		trail={trail}
	/>
);

export default BaseWithOverflowMenu;
