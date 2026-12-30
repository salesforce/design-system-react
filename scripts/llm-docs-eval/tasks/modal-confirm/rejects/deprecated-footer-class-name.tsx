// Reject: uses the deprecated `footerClassName`. The deprecated-API check must fail.
// expect: `footerClassName` is deprecated
import { useState } from 'react';
import { Button, Modal } from '@salesforce/design-system-react';

export default function Solution() {
	const [isOpen, setIsOpen] = useState(false);
	const [deleted, setDeleted] = useState(false);
	const close = () => setIsOpen(false);
	return (
		<div>
			<Button label="Delete record" onClick={() => setIsOpen(true)} />
			{deleted && <p>Record deleted</p>}
			<Modal
				heading="Delete record?"
				isOpen={isOpen}
				onRequestClose={close}
				footerClassName="slds-modal__footer_directional"
				footer={[
					<Button key="cancel" label="Cancel" onClick={close} />,
					<Button
						key="delete"
						label="Delete"
						variant="destructive"
						onClick={() => {
							setDeleted(true);
							close();
						}}
					/>,
				]}
			>
				<p className="slds-p-around_medium">This cannot be undone.</p>
			</Modal>
		</div>
	);
}
