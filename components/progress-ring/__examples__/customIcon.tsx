import Icon from '@salesforce/design-system-react/components/icon';
import ProgressRing from '@salesforce/design-system-react/components/progress-ring';

export default function ProgressRingCustomIconExample() {
	return (
		<div className="slds-grid slds-grid_pull-padded slds-grid_vertical-align-center">
			<div className="slds-col_padded">
				<ProgressRing
					value={20}
					theme="expired"
					hasIcon
					icon={
						<Icon
							assistiveText={{ label: 'Expired' }}
							category="utility"
							name="lock"
						/>
					}
				/>
			</div>
			<div className="slds-col_padded">
				<ProgressRing
					value={60}
					theme="expired"
					hasIcon
					icon={
						<Icon
							assistiveText={{ label: 'Expired' }}
							category="utility"
							name="lock"
						/>
					}
					flowDirection="fill"
				/>
			</div>
		</div>
	);
}
