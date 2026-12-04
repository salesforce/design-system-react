import DynamicIcon from '@salesforce/design-system-react/components/dynamic-icon';

export default function DynamicIconTrend() {
	return (
		<div className="slds-grid slds-grid_pull-padded slds-grid_vertical-align-center">
			<div className="slds-col_padded">
				<DynamicIcon title="Trend icon title" variant="trend" />
			</div>
			<div className="slds-col_padded">
				<DynamicIcon
					title="Trend icon title"
					trendDirection="down"
					variant="trend"
				/>
			</div>
			<div className="slds-col_padded">
				<DynamicIcon
					title="Trend icon title"
					trendDirection="up"
					variant="trend"
				/>
			</div>
			<div className="slds-col_padded">
				<DynamicIcon
					isStatic
					title="Trend icon title"
					trendDirection="up"
					variant="trend"
				/>
			</div>
			<div className="slds-col_padded">
				<DynamicIcon
					isPaused
					title="Trend icon title"
					trendDirection="up"
					variant="trend"
				/>
			</div>
		</div>
	);
}
