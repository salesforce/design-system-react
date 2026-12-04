import { useState } from 'react';
import Button from '@salesforce/design-system-react/components/button';
import DockedComposer from '@salesforce/design-system-react/components/docked-composer';

export default function DockedComposerBase() {
	const [isExpanded, setIsExpanded] = useState(true);
	const [isOpen, setIsOpen] = useState(true);

	return isOpen ? (
		<div
			style={{
				height: '500px',
				position: 'relative',
			}}
		>
			<DockedComposer
				header="What's New this Release?"
				id="docked-composer"
				body={
					<div className="slds-p-around_medium">
						<textarea
							aria-label="Message"
							className="slds-textarea"
							placeholder="Write a message"
							rows={4}
						/>
						<div className="slds-m-top_small slds-text-align_right">
							<Button label="Send" variant="brand" />
						</div>
					</div>
				}
				events={{
					onRequestMinimize: () => setIsExpanded(false),
					onRequestExpand: () => setIsExpanded(true),
					onRequestClose: () => setIsOpen(false),
				}}
				isOpen={isExpanded}
			/>
		</div>
	) : null;
}
