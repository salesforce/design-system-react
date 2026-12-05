import Input from '@salesforce/design-system-react/components/input';
import InputIcon from '@salesforce/design-system-react/components/icon/input-icon';

// A click handler makes an `InputIcon` a button. Replace it with your own.
const handleIconClick = () => undefined;

const Icons = () => (
	<div className="slds-grid slds-grid_pull-padded slds-grid_vertical-align-center">
		<h1 className="slds-text-title_caps slds-p-vertical_medium">
			Input with Icons
		</h1>
		<div className="slds-col_padded">
			<Input
				iconLeft={
					<InputIcon
						assistiveText={{ icon: 'Search' }}
						name="search"
						category="utility"
					/>
				}
				id="unique-id-1"
				label="Input Label"
				placeholder="Static Icon on the left"
			/>
		</div>
		<div className="slds-col_padded">
			<Input
				iconLeft={
					<InputIcon
						assistiveText={{ icon: 'Search' }}
						name="search"
						category="utility"
						onClick={handleIconClick}
					/>
				}
				iconRight={
					<InputIcon
						assistiveText={{ icon: 'Clear' }}
						name="clear"
						category="utility"
						onClick={handleIconClick}
					/>
				}
				id="unique-id-2"
				label="Input Label"
				placeholder="Clickable Icons (Left and Right)"
			/>
		</div>
		<div className="slds-col_padded">
			<Input
				iconRight={
					<InputIcon
						assistiveText={{ icon: 'Clear' }}
						name="clear"
						category="utility"
						onClick={handleIconClick}
					/>
				}
				id="unique-id-3"
				label="Input Label"
				placeholder="Clickable Icon on the right"
			/>
		</div>
		<div className="slds-col_padded">
			<Input
				assistiveText={{ spinner: 'Field data is loading' }}
				iconRight={
					<InputIcon
						assistiveText={{ icon: 'Clear' }}
						name="clear"
						category="utility"
						onClick={handleIconClick}
					/>
				}
				hasSpinner
				id="unique-id-4"
				label="Input Label"
				placeholder="Loading Spinner Icon on the right"
			/>
		</div>
	</div>
);

export default Icons;
