import Tooltip from '@salesforce/design-system-react/components/tooltip';
import ButtonGroup from '@salesforce/design-system-react/components/button-group';
import Button from '@salesforce/design-system-react/components/button';
import Dropdown from '@salesforce/design-system-react/components/menu-dropdown';

export default function TooltipButtonGroup() {
	return (
		<ButtonGroup
			className="slds-p-bottom_medium"
			variant="list"
			id="button-group-tooltip"
		>
			<Tooltip
				id="refresh-tooltip"
				align="bottom"
				content="Buttonbar Tooltip"
				variant="list-item"
				trigger={<Button id="refresh-button" label="Refresh" />}
			/>
			<Tooltip
				id="edit-tooltip"
				align="bottom right"
				content="Buttonbar Tooltip"
				variant="list-item"
				trigger={<Button label="Edit" id="edit-button" />}
			/>
			<Tooltip
				id="drop-tooltip"
				align="bottom right"
				content="Buttonbar Tooltip"
				variant="list-item"
				trigger={
					<Dropdown
						id="options"
						assistiveText={{ icon: 'More Options' }}
						buttonVariant="icon"
						iconCategory="utility"
						iconName="down"
						iconVariant="border-filled"
						options={[
							{ label: 'A Option', value: 'A0' },
							{ label: 'B Option', value: 'B0' },
							{ label: 'C Option', value: 'C0' },
						]}
					/>
				}
			/>
		</ButtonGroup>
	);
}
