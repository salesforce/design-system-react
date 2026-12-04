import DynamicIcon from '@salesforce/design-system-react/components/dynamic-icon';

export default function DynamicIconTyping() {
	return (
		<div className="slds-grid slds-grid_pull-padded slds-grid_vertical-align-center">
			<div className="slds-col_padded">
				<DynamicIcon title="User is typing" variant="typing" />
			</div>
			<div className="slds-col_padded">
				<DynamicIcon isPaused title="User is typing" variant="typing" />
			</div>
			<div className="slds-col_padded">
				<DynamicIcon isStatic title="User is typing" variant="typing" />
			</div>
		</div>
	);
}
