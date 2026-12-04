import ProgressRing from '@salesforce/design-system-react/components/progress-ring';

export default function ProgressRingWarningExample() {
	return (
		<div className="slds-grid slds-grid_pull-padded slds-grid_vertical-align-center">
			<div className="slds-col_padded">
				<ProgressRing value={20} theme="warning" />
			</div>
			<div className="slds-col_padded">
				<ProgressRing value={20} theme="warning" hasIcon />
			</div>
			<div className="slds-col_padded">
				<ProgressRing flowDirection="fill" value={40} theme="warning" hasIcon />
			</div>
			<div className="slds-col_padded">
				<ProgressRing value={100} theme="warning" />
			</div>
		</div>
	);
}
