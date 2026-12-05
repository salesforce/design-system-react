import Icon from '@salesforce/design-system-react/components/icon';

export default function IconSizes() {
	return (
		<div className="slds-grid slds-grid_pull-padded slds-grid_vertical-align-center">
			<div className="slds-col_padded">
				<Icon
					assistiveText={{ label: 'Warning' }}
					category="utility"
					name="warning"
					size="x-small"
				/>
			</div>
			<div className="slds-col_padded">
				<Icon
					assistiveText={{ label: 'Case' }}
					category="standard"
					name="case"
					size="small"
				/>
			</div>
			<div className="slds-col_padded">
				<Icon
					assistiveText={{ label: 'Case' }}
					category="standard"
					name="case"
					size="medium"
				/>
			</div>
			<div className="slds-col_padded">
				<Icon
					assistiveText={{ label: 'Case' }}
					category="standard"
					name="case"
					size="large"
				/>
			</div>
		</div>
	);
}
