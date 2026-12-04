import DynamicIcon from '@salesforce/design-system-react/components/dynamic-icon';

export default function DynamicIconStrength() {
	return (
		<div className="slds-grid slds-grid_pull-padded slds-grid_vertical-align-center">
			<div className="slds-col_padded">
				<DynamicIcon title="Strength icon title" variant="strength" />
			</div>
			<div className="slds-col_padded">
				<DynamicIcon
					isStatic
					strengthLevel={1}
					title="Strength icon title"
					variant="strength"
				/>
			</div>
			<div className="slds-col_padded">
				<DynamicIcon
					isStatic
					strengthLevel={2}
					title="Strength icon title"
					variant="strength"
				/>
			</div>
			<div className="slds-col_padded">
				<DynamicIcon
					isStatic
					strengthLevel={3}
					title="Strength icon title"
					variant="strength"
				/>
			</div>
			<div className="slds-col_padded">
				<DynamicIcon
					isStatic
					strengthLevel={-1}
					title="Strength icon title"
					variant="strength"
				/>
			</div>
			<div className="slds-col_padded">
				<DynamicIcon
					isStatic
					strengthLevel={-2}
					title="Strength icon title"
					variant="strength"
				/>
			</div>
			<div className="slds-col_padded">
				<DynamicIcon
					isStatic
					strengthLevel={-3}
					title="Strength icon title"
					variant="strength"
				/>
			</div>
			<div className="slds-col_padded">
				<DynamicIcon
					strengthLevel={3}
					title="Strength icon title"
					variant="strength"
				/>
			</div>
			<div className="slds-col_padded">
				<DynamicIcon
					strengthLevel={-3}
					title="Strength icon title"
					variant="strength"
				/>
			</div>
			<div className="slds-col_padded">
				<DynamicIcon isPaused title="Strength icon title" variant="strength" />
			</div>
		</div>
	);
}
