import DynamicIcon from '@salesforce/design-system-react/components/dynamic-icon';

export default function DynamicIconEllie() {
	return (
		<div className="slds-grid slds-grid_pull-padded slds-grid_vertical-align-center">
			<div className="slds-col_padded">
				<DynamicIcon title="Ellie icon title" variant="ellie" />
			</div>
			<div className="slds-col_padded">
				<DynamicIcon title="Ellie icon title" isPaused variant="ellie" />
			</div>
			<div className="slds-col_padded">
				<DynamicIcon
					className="ellie-icon-example-custom-class"
					title="Ellie icon title"
					isStatic
					variant="ellie"
				/>
			</div>
		</div>
	);
}
