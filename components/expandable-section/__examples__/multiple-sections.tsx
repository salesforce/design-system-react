import ExpandableSection from '@salesforce/design-system-react/components/expandable-section';

export default function ExpandableSectionMultipleSections() {
	return (
		<div className="slds-grid slds-grid_vertical">
			<ExpandableSection title="Section 1">
				<p>Content for section 1.</p>
			</ExpandableSection>
			<ExpandableSection title="Section 2">
				<p>Content for section 2.</p>
			</ExpandableSection>
			<ExpandableSection title="Section 3">
				<p>Content for section 3.</p>
			</ExpandableSection>
		</div>
	);
}
