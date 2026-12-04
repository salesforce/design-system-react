import actionSprite from '@salesforce-ux/design-system/assets/icons/action-sprite/svg/symbols.svg';
import customSprite from '@salesforce-ux/design-system/assets/icons/custom-sprite/svg/symbols.svg';
import utilitySprite from '@salesforce-ux/design-system/assets/icons/utility-sprite/svg/symbols.svg';
import standardSprite from '@salesforce-ux/design-system/assets/icons/standard-sprite/svg/symbols.svg';
import doctypeSprite from '@salesforce-ux/design-system/assets/icons/doctype-sprite/svg/symbols.svg';
import Icon from '@salesforce/design-system-react/components/icon';
import IconSettings from '@salesforce/design-system-react/components/icon-settings';

// A sprite prop per category points at an imported sprite file.
const Sprite = () => (
	<IconSettings
		standardSprite={standardSprite}
		utilitySprite={utilitySprite}
		actionSprite={actionSprite}
		doctypeSprite={doctypeSprite}
		customSprite={customSprite}
	>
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

export default Sprite;
