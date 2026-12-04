import { useState } from 'react';
import Button from '@salesforce/design-system-react/components/button';
import Modal from '@salesforce/design-system-react/components/modal';

const TopAligned = () => {
	const [isOpen, setIsOpen] = useState(false);
	const close = () => setIsOpen(false);
	return (
		<>
			<Button label="Open Top Aligned" onClick={() => setIsOpen(true)} />
			<Modal
				align="top"
				footer={[
					<Button key="cancel" label="Cancel" onClick={close} />,
					<Button key="save" label="Save" variant="brand" onClick={close} />,
				]}
				heading="Top Aligned Modal"
				isOpen={isOpen}
				onRequestClose={close}
			>
				<section className="slds-p-around_large">
					<p>This modal opens at the top of the window.</p>
				</section>
			</Modal>
		</>
	);
};

export default TopAligned;
