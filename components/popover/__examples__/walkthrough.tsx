import Popover from '@salesforce/design-system-react/components/popover';
import Button from '@salesforce/design-system-react/components/button';

export default function PopoverWalkthrough() {
	return (
		<Popover
			align="right"
			body={
				<p>
					Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
					eiusmod tempor incididunt ut labore et dolore magna aliqua.
				</p>
			}
			footerWalkthroughActions={<Button variant="brand">Next</Button>}
			heading="Manage your channels"
			id="popover-walkthrough"
			stepText="Step 2 of 4"
			variant="walkthrough"
		>
			<Button label="Trigger Popover" />
		</Popover>
	);
}
