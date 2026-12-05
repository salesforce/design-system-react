import { useState } from 'react';
import Popover from '@salesforce/design-system-react/components/popover';
import Button from '@salesforce/design-system-react/components/button';
import ButtonGroup from '@salesforce/design-system-react/components/button-group';
import Card from '@salesforce/design-system-react/components/card';

export default function PopoverWalkthroughOnAnchor() {
	const [isOpen, setIsOpen] = useState(true);

	return (
		<Card
			heading="Accounts"
			headerActions={
				<Popover
					align="bottom right"
					body="Use the toolbar to create, filter and refresh the records in this card."
					footerWalkthroughActions={
						<Button
							label="Next"
							onClick={() => setIsOpen(false)}
							variant="brand"
						/>
					}
					heading="The card toolbar"
					id="walkthrough-anchor-popover"
					isOpen={isOpen}
					onRequestClose={() => setIsOpen(false)}
					openOn="none"
					stepText="Step 2 of 4"
					variant="walkthrough"
				>
					<ButtonGroup>
						<Button label="New" />
						<Button
							assistiveText={{ icon: 'Filter' }}
							iconCategory="utility"
							iconName="filterList"
							iconVariant="border"
							variant="icon"
						/>
						<Button
							assistiveText={{ icon: 'Refresh' }}
							iconCategory="utility"
							iconName="refresh"
							iconVariant="border"
							variant="icon"
						/>
					</ButtonGroup>
				</Popover>
			}
		>
			<p className="slds-p-horizontal_medium">Account records</p>
		</Card>
	);
}
