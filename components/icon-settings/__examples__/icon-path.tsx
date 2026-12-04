import Icon from '@salesforce/design-system-react/components/icon';
import IconSettings from '@salesforce/design-system-react/components/icon-settings';

// `iconPath` is the folder that holds the SLDS icon sprites.
const IconPath = () => (
	<IconSettings iconPath="/assets/icons">
		<div className="slds-grid slds-grid_pull-padded slds-grid_vertical-align-center">
			<div className="slds-col_padded">
				<Icon
					assistiveText={{ label: 'Account' }}
					category="standard"
					name="account"
					size="small"
				/>
			</div>
			<div className="slds-col_padded">
				<Icon
					assistiveText={{ label: 'Announcement' }}
					category="utility"
					name="announcement"
					size="small"
				/>
			</div>
			<div className="slds-col_padded">
				<Icon
					assistiveText={{ label: 'Description' }}
					category="action"
					name="description"
					size="small"
				/>
			</div>
			<div className="slds-col_padded">
				<Icon
					assistiveText={{ label: 'XML' }}
					category="doctype"
					name="xml"
					size="small"
				/>
			</div>
			<div className="slds-col_padded">
				<Icon
					assistiveText={{ label: 'custom5' }}
					category="custom"
					name="custom5"
					size="small"
				/>
			</div>
		</div>
	</IconSettings>
);

export default IconPath;
