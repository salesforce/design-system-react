import DynamicIcon from '@salesforce/design-system-react/components/dynamic-icon';

export default function DynamicIconScore() {
	return (
		<div className="slds-grid slds-grid_pull-padded slds-grid_vertical-align-center">
			<div className="slds-col_padded">
				<DynamicIcon title="Score icon title" variant="score" />
			</div>
			<div className="slds-col_padded">
				<DynamicIcon
					scorePolarity="negative"
					title="Score icon title"
					variant="score"
				/>
			</div>
		</div>
	);
}
