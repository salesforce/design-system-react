import {
	DirectionSettings,
	MenuDropdown,
} from '@salesforce/design-system-react';

const options = [
	{ label: 'Edit', value: 'edit' },
	{ label: 'Delete', value: 'delete' },
];

// One right-to-left region in a left-to-right app. The nested
// `DirectionSettings` sets the direction of its children only, and `dir="rtl"`
// on its root element sets their layout. A menu in a portal gets `dir="rtl"`
// on its portal node too.
const NestedRegion = () => (
	<div className="slds-grid slds-grid_align-spread">
		<MenuDropdown label="Left-to-right" options={options} />
		<DirectionSettings direction="rtl">
			<div dir="rtl">
				<MenuDropdown
					label="Right-to-left"
					menuPosition="overflowBoundaryElement"
					options={options}
				/>
			</div>
		</DirectionSettings>
	</div>
);

export default NestedRegion;
