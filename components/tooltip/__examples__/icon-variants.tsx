import Tooltip from '@salesforce/design-system-react/components/tooltip';

export default function TooltipIconVariants() {
	return (
		<div className="slds-grid slds-gutters_small slds-grid_vertical-align-center">
			{(['bare', 'warning', 'error'] as const).map((iconVariant) => (
				<div key={iconVariant} className="slds-col slds-p-around_x-small">
					<Tooltip
						align="bottom"
						content={`iconVariant="${iconVariant}"`}
						iconVariant={iconVariant}
						id={`tooltip-icon-variant-${iconVariant}`}
					/>{' '}
					{iconVariant}
				</div>
			))}
			<div className="slds-col slds-theme_inverse slds-p-around_x-small">
				<Tooltip
					align="bottom"
					content='iconVariant="inverse"'
					iconVariant="inverse"
					id="tooltip-icon-variant-inverse"
				/>{' '}
				inverse
			</div>
		</div>
	);
}
