import DynamicIcon from '@salesforce/design-system-react/components/dynamic-icon';

export default function DynamicIconEq() {
	return (
		<div className="slds-grid slds-grid_pull-padded slds-grid_vertical-align-center">
			<div className="slds-col_padded">
				<DynamicIcon title="Eq icon title" variant="eq" />
			</div>
			<div className="slds-col_padded">
				<DynamicIcon title="Eq icon title" isStatic variant="eq" />
			</div>
		</div>
	);
}
