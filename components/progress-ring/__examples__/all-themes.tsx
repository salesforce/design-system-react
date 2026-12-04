import ProgressRing from '@salesforce/design-system-react/components/progress-ring';

export default function ProgressRingAllThemes() {
	return (
		<div className="slds-grid slds-wrap slds-gutters">
			<div className="slds-col slds-size_1-of-4 slds-text-align_center">
				<ProgressRing value={50} theme="active" hasIcon />
				<p className="slds-m-top_small">Active (50%)</p>
			</div>
			<div className="slds-col slds-size_1-of-4 slds-text-align_center">
				<ProgressRing value={75} theme="warning" hasIcon />
				<p className="slds-m-top_small">Warning (75%)</p>
			</div>
			<div className="slds-col slds-size_1-of-4 slds-text-align_center">
				<ProgressRing value={100} theme="expired" hasIcon />
				<p className="slds-m-top_small">Expired (100%)</p>
			</div>
			<div className="slds-col slds-size_1-of-4 slds-text-align_center">
				<ProgressRing value={100} theme="complete" hasIcon />
				<p className="slds-m-top_small">Complete (100%)</p>
			</div>
		</div>
	);
}
