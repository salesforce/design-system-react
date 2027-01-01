import { Button, Popover } from '@salesforce/design-system-react';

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
