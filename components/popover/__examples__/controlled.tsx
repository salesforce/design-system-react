import { useState } from 'react';
import { Button, Popover } from '@salesforce/design-system-react';

export default function PopoverControlled() {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<div>
			<div className="slds-m-bottom_small">
				Popover is: {isOpen ? 'Open' : 'Closed'}
			</div>
			<Popover
				body="This is a controlled popover. Use the button or close icon to toggle."
				heading="Controlled Popover"
				id="controlled-popover"
				isOpen={isOpen}
				onRequestOpen={() => setIsOpen(true)}
				onRequestClose={() => setIsOpen(false)}
			>
				<Button label={isOpen ? 'Click to close' : 'Click to open'} />
			</Popover>
		</div>
	);
}
