import { useState } from 'react';
import Button from '@salesforce/design-system-react/components/button';
import Modal from '@salesforce/design-system-react/components/modal';

// Without a `heading`, `assistiveText.dialogLabel` names the dialog for
// screen readers.
const NoHeader = () => {
	const [isOpen, setIsOpen] = useState(false);
	const close = () => setIsOpen(false);
	return (
		<>
			<Button label="Open No Header Modal" onClick={() => setIsOpen(true)} />
			<Modal
				footer={[
					<Button key="cancel" label="Cancel" onClick={close} />,
					<Button key="save" label="Save" variant="brand" onClick={close} />,
				]}
				assistiveText={{ dialogLabel: 'Modal without header' }}
				isOpen={isOpen}
				onRequestClose={close}
			>
				<section className="slds-p-around_large">
					<p>
						This modal has no visible header, but includes an assistive text
						label for screen readers.
					</p>
				</section>
			</Modal>
		</>
	);
};

export default NoHeader;
