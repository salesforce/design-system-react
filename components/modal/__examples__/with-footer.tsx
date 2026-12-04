import { useState } from 'react';
import Button from '@salesforce/design-system-react/components/button';
import Modal from '@salesforce/design-system-react/components/modal';

// The footer buttons close the modal too. Save would submit the form first.
const WithFooter = () => {
	const [isOpen, setIsOpen] = useState(false);
	const close = () => setIsOpen(false);
	return (
		<>
			<Button label="Open with Footer" onClick={() => setIsOpen(true)} />
			<Modal
				footer={[
					<Button key="cancel" label="Cancel" onClick={close} />,
					<Button key="save" label="Save" variant="brand" onClick={close} />,
				]}
				heading="New Opportunity"
				isOpen={isOpen}
				onRequestClose={close}
				tagline="Enter in details below"
			>
				<section className="slds-p-around_large">
					<div className="slds-form-element">
						<label className="slds-form-element__label" htmlFor="footer-name">
							Opportunity Name
						</label>
						<div className="slds-form-element__control">
							<input
								id="footer-name"
								className="slds-input"
								type="text"
								placeholder="Enter name"
							/>
						</div>
					</div>
				</section>
			</Modal>
		</>
	);
};

export default WithFooter;
