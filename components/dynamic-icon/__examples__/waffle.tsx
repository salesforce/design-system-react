import DynamicIcon from '@salesforce/design-system-react/components/dynamic-icon';

export default function DynamicIconWaffle() {
	return (
		<div className="slds-grid slds-grid_pull-padded slds-grid_vertical-align-center">
			<div className="slds-col_padded">
				<DynamicIcon title="Open App Launcher" variant="waffle" />
			</div>
			<div className="slds-col_padded">
				<DynamicIcon isPaused title="Open App Launcher" variant="waffle" />
			</div>
		</div>
	);
}
