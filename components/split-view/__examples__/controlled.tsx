import { useState } from 'react';
import Card from '@salesforce/design-system-react/components/card';
import SplitView from '@salesforce/design-system-react/components/split-view';

const master = (
	<div className="slds-p-around_medium">
		<h2 className="slds-text-heading_small slds-m-bottom_small">
			Master Panel
		</h2>
		<ul className="slds-list_dotted">
			<li className="slds-m-bottom_x-small">Item 1</li>
			<li className="slds-m-bottom_x-small">Item 2</li>
			<li className="slds-m-bottom_x-small">Item 3</li>
			<li className="slds-m-bottom_x-small">Item 4</li>
			<li className="slds-m-bottom_x-small">Item 5</li>
		</ul>
	</div>
);

const detail = (
	<div className="slds-p-around_medium">
		<h2 className="slds-text-heading_medium slds-m-bottom_medium">
			Detail Panel
		</h2>
		<p className="slds-m-bottom_medium">
			This is the detail panel. Click the toggle button to show or hide the
			master panel.
		</p>
		<Card heading="Sample Card" bodyClassName="slds-p-around_medium">
			<p>Card content goes here.</p>
		</Card>
	</div>
);

export default function SplitViewControlled() {
	const [isOpen, setIsOpen] = useState(true);

	return (
		<div>
			<div className="slds-m-bottom_medium">
				<button
					className="slds-button slds-button_neutral"
					onClick={() => setIsOpen(!isOpen)}
				>
					{isOpen ? 'Close Panel' : 'Open Panel'}
				</button>
				<span className="slds-m-left_medium">
					State: {isOpen ? 'Open' : 'Closed'}
				</span>
			</div>
			<div style={{ height: '300px', border: '1px solid #d8dde6' }}>
				<SplitView
					master={master}
					detail={detail}
					isOpen={isOpen}
					events={{
						onToggle: (event, data) => setIsOpen(data.isOpen),
					}}
				/>
			</div>
		</div>
	);
}
