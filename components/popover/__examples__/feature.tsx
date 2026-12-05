import Popover from '@salesforce/design-system-react/components/popover';
import Button from '@salesforce/design-system-react/components/button';
import Icon from '@salesforce/design-system-react/components/icon';

export default function PopoverFeature() {
	return (
		<Popover
			align="top left"
			body={
				<div>
					<p className="slds-p-bottom_x-small">
						Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
						eiusmod tempor incididunt ut labore et dolore magna aliqua.
					</p>
				</div>
			}
			footerWalkthroughActions={<Button variant="neutral">Learn More</Button>}
			heading="Title"
			id="popover-feature"
			icon={<Icon category="utility" name="description" size="small" inverse />}
			variant="feature"
		>
			<Button label="Trigger Popover" />
		</Popover>
	);
}
