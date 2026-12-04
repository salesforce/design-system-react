import { useState } from 'react';
import Button from '@salesforce/design-system-react/components/button';
import Modal from '@salesforce/design-system-react/components/modal';

// `parentSelector` returns the element the modal renders into. By default it
// is `document.body`.
const CustomParent = () => {
	const [isOpen, setIsOpen] = useState(false);
	const close = () => setIsOpen(false);
	return (
		<div id="my-modal-container">
			<Button label="Open in a custom parent" onClick={() => setIsOpen(true)} />
			<Modal
				footer={[
					<Button key="cancel" label="Cancel" onClick={close} />,
					<Button key="save" label="Save" variant="brand" onClick={close} />,
				]}
				heading="Modal header"
				isOpen={isOpen}
				onRequestClose={close}
				parentSelector={() =>
					document.getElementById('my-modal-container') ?? document.body
				}
			>
				<section className="slds-p-around_medium">
					<p>This modal renders inside #my-modal-container.</p>
				</section>
			</Modal>
		</div>
	);
};

export default CustomParent;
