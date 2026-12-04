import Button from '@salesforce/design-system-react/components/button';
import ButtonGroup from '@salesforce/design-system-react/components/button-group';
import Dropdown from '@salesforce/design-system-react/components/menu-dropdown';

const options = [
	{ label: 'A Option', value: 'A0' },
	{ label: 'B Option', value: 'B0' },
	{ label: 'C Option', value: 'C0' },
];

const ListVariant = () => (
	<>
		<ButtonGroup id="button-group-list-1" variant="list">
			<Button id="refresh-button-1" label="Refresh" />
			<Button label="Edit" id="edit-button-1" />
			<Dropdown
				id="options-1"
				assistiveText={{ icon: 'More Options' }}
				buttonVariant="icon"
				iconCategory="utility"
				iconName="down"
				iconVariant="border-filled"
				options={options}
			/>
		</ButtonGroup>
		<br />
		<br />
		<ButtonGroup
			classNameContainer="custom-container-class"
			id="button-group-list-2"
			labels={{ label: 'Actions' }}
			variant="list"
		>
			<Button id="refresh-button-2" label="Refresh" />
			<Button label="Edit" id="edit-button-2" />
			<Dropdown
				id="options-2"
				assistiveText={{ icon: 'More Options' }}
				buttonVariant="icon"
				iconCategory="utility"
				iconName="down"
				iconVariant="border-filled"
				options={options}
			/>
		</ButtonGroup>
	</>
);

export default ListVariant;
