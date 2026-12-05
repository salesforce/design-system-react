import Input from '@salesforce/design-system-react/components/input';
import Tooltip from '@salesforce/design-system-react/components/tooltip';

const FieldLevelHelp = () => (
	<div>
		<h1 className="slds-text-title_caps slds-p-vertical_medium">
			Field Level Help
		</h1>
		<Input
			id="field-level-help"
			label="My Label"
			fieldLevelHelpTooltip={
				<Tooltip
					id="field-level-help-tooltip"
					align="top left"
					content="Some helpful information"
				/>
			}
		/>
	</div>
);

export default FieldLevelHelp;
