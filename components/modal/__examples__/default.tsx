import { useState } from 'react';
import Button from '@salesforce/design-system-react/components/button';
import Modal from '@salesforce/design-system-react/components/modal';

// `isOpen` is controlled: open the modal from state, and close it in
// `onRequestClose` (the close button and Escape call it).
const Default = () => {
	const [isOpen, setIsOpen] = useState(false);
	const close = () => setIsOpen(false);
	return (
		<>
			<Button label="Open Modal" onClick={() => setIsOpen(true)} />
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
					<div className="slds-form-element slds-m-bottom_large">
						<label className="slds-form-element__label" htmlFor="oppty-name">
							Opportunity Name
						</label>
						<div className="slds-form-element__control">
							<input
								id="oppty-name"
								className="slds-input"
								type="text"
								placeholder="Enter name"
							/>
						</div>
					</div>
					<div className="slds-form-element">
						<label className="slds-form-element__label" htmlFor="oppty-amount">
							Amount
						</label>
						<div className="slds-form-element__control">
							<input
								id="oppty-amount"
								className="slds-input"
								type="text"
								placeholder="Enter Amount"
							/>
						</div>
					</div>
				</section>
			</Modal>
		</>
	);
};

export default Default;
