import { useState } from 'react';
import Button from '@salesforce/design-system-react/components/button';
import DockedComposer from '@salesforce/design-system-react/components/docked-composer';

export default function DockedComposerInteractive() {
	const [isOpen, setIsOpen] = useState(true);

	return (
		<DockedComposer
			isOpen={isOpen}
			header="New Email"
			body={
				<div className="slds-p-around_medium">
					<div className="slds-form-element">
						<label className="slds-form-element__label" htmlFor="to-field">
							To
						</label>
						<div className="slds-form-element__control">
							<input
								type="text"
								id="to-field"
								className="slds-input"
								placeholder="Enter recipient"
							/>
						</div>
					</div>
					<div className="slds-form-element slds-m-top_small">
						<label className="slds-form-element__label" htmlFor="subject-field">
							Subject
						</label>
						<div className="slds-form-element__control">
							<input
								type="text"
								id="subject-field"
								className="slds-input"
								placeholder="Enter subject"
							/>
						</div>
					</div>
					<div className="slds-form-element slds-m-top_small">
						<label className="slds-form-element__label" htmlFor="body-field">
							Body
						</label>
						<div className="slds-form-element__control">
							<textarea
								id="body-field"
								className="slds-textarea"
								placeholder="Enter message"
								rows={4}
							/>
						</div>
					</div>
					<div className="slds-m-top_small slds-text-align_right">
						<Button label="Send" variant="brand" />
					</div>
				</div>
			}
			events={{
				onRequestMinimize: () => setIsOpen(false),
				onRequestExpand: () => setIsOpen(true),
				onRequestClose: () => {},
			}}
		/>
	);
}
