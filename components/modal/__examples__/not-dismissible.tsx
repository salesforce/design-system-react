import { useState } from 'react';
import Button from '@salesforce/design-system-react/components/button';
import Modal from '@salesforce/design-system-react/components/modal';

// `disableClose` removes the close button, and Escape and outside clicks do
// not close the modal. The footer button is the only way out.
const NotDismissible = () => {
	const [isOpen, setIsOpen] = useState(false);
	return (
		<>
			<Button
				label="Open Non-Dismissible Modal"
				onClick={() => setIsOpen(true)}
			/>
			<Modal
				disableClose
				footer={
					<Button
						label="I Accept"
						variant="brand"
						onClick={() => setIsOpen(false)}
					/>
				}
				heading="Required Action"
				isOpen={isOpen}
				onRequestClose={() => setIsOpen(false)}
			>
				<div className="slds-p-around_medium">
					<p>You must accept the terms and conditions to continue.</p>
				</div>
			</Modal>
		</>
	);
};

export default NotDismissible;
