import { useState } from 'react';
import ExpandableSection from '@salesforce/design-system-react/components/expandable-section';

export default function ExpandableSectionControlledButton() {
	const [isOpen, setIsOpen] = useState(true);

	return (
		<div>
			<button
				className="slds-button slds-button_neutral slds-m-bottom_medium"
				onClick={() => setIsOpen(!isOpen)}
			>
				{isOpen ? 'Collapse' : 'Expand'} Section
			</button>
			<ExpandableSection
				title="Controlled Section"
				isOpen={isOpen}
				onToggleOpen={(e, { isOpen: nextIsOpen }) => setIsOpen(nextIsOpen)}
			>
				<p>This section is controlled by external state.</p>
			</ExpandableSection>
		</div>
	);
}
