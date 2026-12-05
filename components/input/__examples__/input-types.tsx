import Input from '@salesforce/design-system-react/components/input';

const InputTypes = () => (
	<div className="slds-grid slds-wrap slds-gutters">
		<div className="slds-col slds-size_1-of-2 slds-p-bottom_medium">
			<Input
				id="text-input"
				label="Text"
				type="text"
				placeholder="Text input"
			/>
		</div>
		<div className="slds-col slds-size_1-of-2 slds-p-bottom_medium">
			<Input
				id="email-input"
				label="Email"
				type="email"
				placeholder="email@example.com"
			/>
		</div>
		<div className="slds-col slds-size_1-of-2 slds-p-bottom_medium">
			<Input
				id="password-input"
				label="Password"
				type="password"
				placeholder="Enter password"
			/>
		</div>
		<div className="slds-col slds-size_1-of-2 slds-p-bottom_medium">
			<Input
				id="tel-input"
				label="Phone"
				type="tel"
				placeholder="(555) 555-5555"
			/>
		</div>
		<div className="slds-col slds-size_1-of-2 slds-p-bottom_medium">
			<Input
				id="url-input"
				label="URL"
				type="url"
				placeholder="https://example.com"
			/>
		</div>
		<div className="slds-col slds-size_1-of-2 slds-p-bottom_medium">
			<Input id="number-input" label="Number" type="number" placeholder="0" />
		</div>
		<div className="slds-col slds-size_1-of-2 slds-p-bottom_medium">
			<Input id="date-input" label="Date" type="date" />
		</div>
		<div className="slds-col slds-size_1-of-2 slds-p-bottom_medium">
			<Input id="time-input" label="Time" type="time" />
		</div>
	</div>
);

export default InputTypes;
