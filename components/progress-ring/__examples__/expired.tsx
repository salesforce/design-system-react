import ProgressRing from '@salesforce/design-system-react/components/progress-ring';

export default function ProgressRingExpiredExample() {
	return (
		<div className="slds-grid slds-grid_pull-padded slds-grid_vertical-align-center">
			<div className="slds-col_padded">
				<ProgressRing value={20} theme="expired" />
			</div>
			<div className="slds-col_padded">
				<ProgressRing value={20} theme="expired" hasIcon />
			</div>
			<div className="slds-col_padded">
				<ProgressRing flowDirection="fill" value={40} theme="expired" hasIcon />
			</div>
			<div className="slds-col_padded">
				<ProgressRing value={100} theme="expired" />
			</div>
		</div>
	);
}
