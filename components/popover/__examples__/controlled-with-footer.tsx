import { useState } from 'react';
import Popover from '@salesforce/design-system-react/components/popover';
import Button from '@salesforce/design-system-react/components/button';

export default function PopoverControlledWithFooter() {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<div>
			<Popover
				isOpen={isOpen}
				body="Are you sure you want to continue with your action?"
				footer={
					<div className="slds-text-align_right">
						<Button label="Cancel" onClick={() => setIsOpen(false)} />
						<Button
							variant="brand"
							label="Apply"
							onClick={() => setIsOpen(false)}
						/>
					</div>
				}
				heading="Confirmation"
				id="popover-controlled-with-footer"
				onRequestClose={() => setIsOpen(false)}
				onRequestOpen={() => setIsOpen(true)}
			>
				<Button label="Trigger Popover" />
			</Popover>
		</div>
	);
}
