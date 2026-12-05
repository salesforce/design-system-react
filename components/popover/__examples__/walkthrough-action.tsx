import Popover from '@salesforce/design-system-react/components/popover';
import Button from '@salesforce/design-system-react/components/button';

export default function PopoverWalkthroughAction() {
	return (
		<Popover
			align="right"
			body={<p>Text that describes the action</p>}
			heading="Title"
			id="popover-walkthrough"
			stepText="Step 3 of 4"
			variant="walkthrough-action"
		>
			<Button label="Trigger Popover" />
		</Popover>
	);
}
