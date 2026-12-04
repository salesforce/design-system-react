import DynamicIcon from '@salesforce/design-system-react/components/dynamic-icon';

export default function DynamicIconTrendDirections() {
	return (
		<div className="slds-grid slds-grid_pull-padded">
			<div className="slds-p-horizontal_small">
				<DynamicIcon variant="trend" title="Trend: Up" trendDirection="up" />
				<p className="slds-text-align_center">Up</p>
			</div>
			<div className="slds-p-horizontal_small">
				<DynamicIcon
					variant="trend"
					title="Trend: Neutral"
					trendDirection="neutral"
				/>
				<p className="slds-text-align_center">Neutral</p>
			</div>
			<div className="slds-p-horizontal_small">
				<DynamicIcon
					variant="trend"
					title="Trend: Down"
					trendDirection="down"
				/>
				<p className="slds-text-align_center">Down</p>
			</div>
		</div>
	);
}
