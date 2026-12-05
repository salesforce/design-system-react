import { useState } from 'react';
import EditDialog from '@salesforce/design-system-react/components/popover/edit-dialog';
import Input from '@salesforce/design-system-react/components/input';

const DEFAULT_FIRST_NAME = 'John';
const DEFAULT_LAST_NAME = 'Smith';

export default function PopoverEditDialog() {
	const [isOpen, setIsOpen] = useState(false);
	// The values in the edit input fields
	const [firstName, setFirstName] = useState(DEFAULT_FIRST_NAME);
	const [lastName, setLastName] = useState(DEFAULT_LAST_NAME);
	// The saved values
	const [savedFirstName, setSavedFirstName] = useState(DEFAULT_FIRST_NAME);
	const [savedLastName, setSavedLastName] = useState(DEFAULT_LAST_NAME);

	const handleRequestClose = () => {
		setIsOpen(false);
		setFirstName(savedFirstName);
		setLastName(savedLastName);
	};

	const handleSave = () => {
		setSavedFirstName(firstName);
		setSavedLastName(lastName);
		setIsOpen(false);
	};

	// Body of Edit Dialog that is shown when clicking on edit button (pencil icon)
	const editDialogPopoverBody = (
		<div className="slds-form slds-form_stacked slds-p-top_medium slds-p-right_small slds-p-left_small">
			<h2 id="edit-name" className="slds-assistive-text">
				Edit Name
			</h2>
			<Input
				id="first-name"
				label="First Name"
				value={firstName}
				onChange={(event, { value }) => setFirstName(value)}
			/>
			<Input
				id="last-name"
				label="Last Name"
				value={lastName}
				onChange={(event, { value }) => setLastName(value)}
			/>
		</div>
	);

	return (
		<div>
			<span className="slds-p-right_x-small">
				{savedFirstName} {savedLastName}
			</span>
			<EditDialog
				ariaLabelledby="edit-name"
				body={editDialogPopoverBody}
				isModified={firstName !== savedFirstName || lastName !== savedLastName}
				onCancel={handleRequestClose}
				onRequestClose={handleRequestClose}
				onSave={handleSave}
				handleOpen={() => setIsOpen(true)}
				position="absolute"
				align="top left"
				id="edit-dialog-popover"
				isOpen={isOpen}
			/>
		</div>
	);
}
