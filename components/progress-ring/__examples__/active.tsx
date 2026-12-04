import ProgressRing from '@salesforce/design-system-react/components/progress-ring';

export default function ProgressRingActiveExample() {
	return (
		<div className="slds-grid slds-grid_pull-padded slds-grid_vertical-align-center">
			<div className="slds-col_padded">
				<ProgressRing flowDirection="fill" value={20} theme="active" />
			</div>
			<div className="slds-col_padded">
				<ProgressRing value={100} theme="active" />
			</div>
		</div>
	);
}
