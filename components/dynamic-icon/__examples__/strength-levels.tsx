import DynamicIcon from '@salesforce/design-system-react/components/dynamic-icon';

export default function DynamicIconStrengthLevels() {
	return (
		<div className="slds-grid slds-grid_vertical slds-grid_vertical-align-start">
			<div className="slds-m-bottom_small">
				<DynamicIcon
					variant="strength"
					title="Strength: -3"
					strengthLevel={-3}
				/>
				<span className="slds-m-left_small">Level -3</span>
			</div>
			<div className="slds-m-bottom_small">
				<DynamicIcon variant="strength" title="Strength: 0" strengthLevel={0} />
				<span className="slds-m-left_small">Level 0</span>
			</div>
			<div className="slds-m-bottom_small">
				<DynamicIcon variant="strength" title="Strength: 3" strengthLevel={3} />
				<span className="slds-m-left_small">Level 3</span>
			</div>
		</div>
	);
}
