import { useState } from 'react';
import Button from '@salesforce/design-system-react/components/button';
import Modal from '@salesforce/design-system-react/components/modal';

// A `tagline` can be text or markup, and can contain links.
const Taglines = () => {
	const [isOpen, setIsOpen] = useState(false);
	const close = () => setIsOpen(false);
	return (
		<>
			<Button label="Open Modal with tagline" onClick={() => setIsOpen(true)} />
			<Modal
				footer={[
					<Button key="cancel" label="Cancel" onClick={close} />,
					<Button key="save" label="Save" variant="brand" onClick={close} />,
				]}
				heading="Modal header"
				isOpen={isOpen}
				onRequestClose={close}
				tagline={
					<span>
						Here’s a tagline if you need it. It can extend across multiple
						lines, and it can{' '}
						<a href="#contain-links">contain links or be a link</a>.
					</span>
				}
			>
				<section className="slds-p-around_medium">
					<p>
						Sit nulla est ex deserunt exercitation anim occaecat. Nostrud
						ullamco deserunt aute id consequat veniam incididunt duis in sint
						irure nisi.
					</p>
				</section>
			</Modal>
		</>
	);
};

export default Taglines;
