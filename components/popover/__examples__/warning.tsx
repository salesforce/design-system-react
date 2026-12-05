import Popover from '@salesforce/design-system-react/components/popover';
import Button from '@salesforce/design-system-react/components/button';

export default function PopoverWarning() {
	return (
		<Popover
			align="top left"
			body={
				<div>
					<p className="slds-p-bottom_x-small">
						Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin in
						pretium leo. Praesent quis risus eget libero commodo mollis.
					</p>
					<p className="slds-p-bottom_x-small">
						Quisque tincidunt eleifend pharetra. Etiam condimentum neque nec
						neque interdum, vitae dapibus est accumsan. Vestibulum rhoncus
						consectetur mi, sit amet interdum purus. Suspendisse rhoncus, orci a
						mattis rhoncus, nulla lacus pharetra orci, in eleifend at tristique
						nisi tristique.
					</p>
					<p className="slds-p-bottom_x-small">
						Pellentesque magna tellus, dapibus vitae placerat nec, viverra vel
						mi.{' '}
						<a href="#learn-more" title="Learn More">
							Learn More
						</a>
					</p>
				</div>
			}
			heading="Review warning"
			id="popover-error"
			variant="warning"
		>
			<Button label="Trigger Popover" />
		</Popover>
	);
}
