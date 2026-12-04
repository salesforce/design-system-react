import Button from '@salesforce/design-system-react/components/button';
import ButtonGroup from '@salesforce/design-system-react/components/button-group';
import Dropdown from '@salesforce/design-system-react/components/menu-dropdown';

// A MenuDropdown as the last child holds the less common actions.
const MoreIcon = () => (
	<ButtonGroup id="button-group-more-icon">
		<Button label="Refresh" />
		<Button label="Edit" />
		<Button label="Save" />
		<Dropdown
			id="ButtonGroupExampleDropdown"
			assistiveText={{ icon: 'More Options' }}
			buttonVariant="icon"
			iconCategory="utility"
			iconName="down"
			iconVariant="border-filled"
			openOn="click"
			options={[
				{ label: 'undo', value: 'A0' },
				{ label: 'redo', value: 'B0' },
				{ label: 'activate', value: 'C0' },
			]}
		/>
	</ButtonGroup>
);

export default MoreIcon;
