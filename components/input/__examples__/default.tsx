import Input from '@salesforce/design-system-react/components/input';

const Default = () => (
	<section className="slds-grid slds-grid_pull-padded slds-grid_vertical-align-center">
		<div className="slds-col_padded">
			<h1 className="slds-text-title_caps slds-p-vertical_medium">
				Base Input with visible label
			</h1>
			<Input id="base-id" label="My Label" placeholder="My placeholder" />
		</div>
		<div className="slds-col_padded">
			<h1 className="slds-text-title_caps slds-p-vertical_medium">
				Base Input with hidden label (assistive text)
			</h1>
			<Input
				assistiveText={{ label: 'My label' }}
				id="assistiveLabel-id"
				placeholder="My placeholder"
			/>
		</div>
		<div className="slds-col_padded">
			<h1 className="slds-text-title_caps slds-p-vertical_medium">
				Base Input with Fixed Text
			</h1>
			<Input
				id="fixed-text-id"
				fixedTextLeft="$"
				label="Total amount"
				placeholder="Enter amount in USD"
			/>
		</div>
	</section>
);

export default Default;
