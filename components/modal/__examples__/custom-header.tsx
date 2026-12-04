import { useState } from 'react';
import Badge from '@salesforce/design-system-react/components/badge';
import Button from '@salesforce/design-system-react/components/button';
import Modal from '@salesforce/design-system-react/components/modal';

// `header` replaces the heading and tagline with your own content. Name the
// dialog with `assistiveText.dialogLabel`.
const CustomHeader = () => {
	const [isOpen, setIsOpen] = useState(false);
	return (
		<>
			<Button label="Open Custom Header" onClick={() => setIsOpen(true)} />
			<Modal
				assistiveText={{ dialogLabel: 'Custom Header Content' }}
				footer={<Button label="Close" onClick={() => setIsOpen(false)} />}
				header={
					<div className="slds-grid slds-grid_vertical-align-center">
						<Badge color="success" content="New" />
						<span className="slds-m-left_x-small slds-text-heading_medium">
							Custom Header Content
						</span>
					</div>
				}
				isOpen={isOpen}
				onRequestClose={() => setIsOpen(false)}
			>
				<section className="slds-p-around_large">
					<p>This modal has a custom header with a badge.</p>
				</section>
			</Modal>
		</>
	);
};

export default CustomHeader;
