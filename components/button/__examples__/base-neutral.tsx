import Button from '@salesforce/design-system-react/components/button';

const BaseNeutral = () => (
	<div className="slds-x-small-buttons_horizontal">
		<Button
			label="Base"
			onClick={(event) => console.log('Base clicked', event.currentTarget)}
			variant="base"
		/>

		<Button label="Neutral" />

		<Button
			iconCategory="utility"
			iconName="download"
			iconPosition="left"
			label="Neutral Icon"
		/>

		<Button label="Responsive" responsive />
	</div>
);

export default BaseNeutral;
