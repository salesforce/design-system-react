import Input from '@salesforce/design-system-react/components/input';

const InactiveInputs = () => (
	<section className="slds-grid slds-grid_pull-padded slds-grid_vertical-align-center">
		<div className="slds-col_padded">
			<h1 className="slds-text-title_caps slds-p-vertical_medium">
				Disabled Input
			</h1>
			<Input
				id="disabled-input-id"
				label="My Label"
				disabled
				value="Disabled value"
			/>
		</div>
		<div className="slds-col_padded">
			<h1 className="slds-text-title_caps slds-p-vertical_medium">
				ReadOnly Input
			</h1>
			<Input
				id="unique-id-3"
				label="Input Label"
				readOnly
				value="Read Only Value"
			/>
		</div>
	</section>
);

export default InactiveInputs;
