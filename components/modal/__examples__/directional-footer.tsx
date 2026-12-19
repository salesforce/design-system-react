import { useState } from 'react';
import { Button, Modal } from '@salesforce/design-system-react';

// `directional` puts the first footer button on the left and the rest on the
// right, for Back and Next steps.
const DirectionalFooter = () => {
	const [isOpen, setIsOpen] = useState(false);
	const close = () => setIsOpen(false);
	return (
		<>
			<Button label="Open Directional Footer" onClick={() => setIsOpen(true)} />
			<Modal
				directional
				footer={[
					<Button key="back" label="Back" onClick={close} />,
					<Button key="next" label="Next" variant="brand" onClick={close} />,
				]}
				heading="Step 2 of 3"
				isOpen={isOpen}
				onRequestClose={close}
				tagline="Configure your settings"
			>
				<section className="slds-p-around_large">
					<p>Choose the settings for this step, then select Next.</p>
				</section>
			</Modal>
		</>
	);
};

export default DirectionalFooter;
