import ExpandableSection from '@salesforce/design-system-react/components/expandable-section';

export default function ExpandableSectionRichContent() {
	return (
		<ExpandableSection title="Rich Content Section">
			<div className="slds-grid slds-wrap">
				<div className="slds-col slds-size_1-of-2 slds-p-around_small">
					<div className="slds-box">
						<h4 className="slds-text-heading_small">Item 1</h4>
						<p>Description for item 1</p>
					</div>
				</div>
				<div className="slds-col slds-size_1-of-2 slds-p-around_small">
					<div className="slds-box">
						<h4 className="slds-text-heading_small">Item 2</h4>
						<p>Description for item 2</p>
					</div>
				</div>
			</div>
		</ExpandableSection>
	);
}
