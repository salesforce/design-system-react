import ProgressRing from '@salesforce/design-system-react/components/progress-ring';

export default function ProgressRingCompleteExample() {
	return (
		<div className="slds-grid slds-grid_pull-padded slds-grid_vertical-align-center">
			<div className="slds-col_padded">
				<ProgressRing value={100} theme="complete" />
			</div>
			<div className="slds-col_padded">
				<ProgressRing value={100} theme="complete" hasIcon />
			</div>
			<div className="slds-col_padded" />
		</div>
	);
}
