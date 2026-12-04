import ProgressRing from '@salesforce/design-system-react/components/progress-ring';

export default function ProgressRingBaseExample() {
	return (
		<div className="slds-grid slds-grid_pull-padded slds-grid_vertical-align-center">
			<div className="slds-col_padded">
				<ProgressRing value={0} />
			</div>
			<div className="slds-col_padded">
				<ProgressRing value={20} />
			</div>
			<div className="slds-col_padded">
				<ProgressRing flowDirection="fill" size="large" value={40} />
			</div>
			<div className="slds-col_padded">
				<ProgressRing size="large" value={100} />
			</div>
		</div>
	);
}
