import Popover from '@salesforce/design-system-react/components/popover';
import Button from '@salesforce/design-system-react/components/button';

export default function PopoverAlignments() {
	return (
		<div className="slds-grid slds-wrap slds-grid_pull-padded">
			<div className="slds-p-around_medium">
				<Popover
					body="Top aligned popover"
					heading="Top"
					align="top"
					id="top-popover"
				>
					<Button label="Top" />
				</Popover>
			</div>
			<div className="slds-p-around_medium">
				<Popover
					body="Bottom aligned popover"
					heading="Bottom"
					align="bottom"
					id="bottom-popover"
				>
					<Button label="Bottom" />
				</Popover>
			</div>
			<div className="slds-p-around_medium">
				<Popover
					body="Left aligned popover"
					heading="Left"
					align="left"
					id="left-popover"
				>
					<Button label="Left" />
				</Popover>
			</div>
			<div className="slds-p-around_medium">
				<Popover
					body="Right aligned popover"
					heading="Right"
					align="right"
					id="right-popover"
				>
					<Button label="Right" />
				</Popover>
			</div>
		</div>
	);
}
