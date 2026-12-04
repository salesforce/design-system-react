import { useState } from 'react';
import Button from '@salesforce/design-system-react/components/button';
import Modal from '@salesforce/design-system-react/components/modal';

// A `tagline` can be text or markup, and can contain links.
const Taglines = () => {
	const [isOpen, setIsOpen] = useState(false);
	return (
		<>
			<Button label="Open Modal with tagline" onClick={() => setIsOpen(true)} />
			<Modal
				heading="Modal header"
				isOpen={isOpen}
				onRequestClose={() => setIsOpen(false)}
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
