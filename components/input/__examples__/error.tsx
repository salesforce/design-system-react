import Input from '@salesforce/design-system-react/components/input';
import InputIcon from '@salesforce/design-system-react/components/icon/input-icon';

// A click handler makes an `InputIcon` a button. Replace it with your own.
const handleIconClick = () => undefined;

const ErrorInput = () => (
	<div className="slds-grid slds-grid_pull-padded slds-grid_vertical-align-center">
		<div className="slds-col_padded">
			<Input
				aria-describedby="error-4"
				id="unique-id-4"
				label="Input Label"
				required
				errorText="Error Message"
				placeholder="Placeholder Text"
			/>
		</div>
		<div className="slds-col_padded">
			<Input
				iconLeft={
					<InputIcon
						assistiveText={{ icon: 'Search' }}
						name="error"
						category="utility"
						color="error"
						onClick={handleIconClick}
					/>
				}
				aria-describedby="error-5"
				id="unique-id-5"
				label="Input Label"
				required
				errorText="Error Message"
				placeholder="Placeholder Text"
			/>
		</div>
	</div>
);

export default ErrorInput;
