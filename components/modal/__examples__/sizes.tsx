import { useState } from 'react';
import Button from '@salesforce/design-system-react/components/button';
import Modal, {
	type ModalSize,
} from '@salesforce/design-system-react/components/modal';

const SIZES: ModalSize[] = ['small', 'medium', 'large'];

const Sizes = () => {
	const [openSize, setOpenSize] = useState<ModalSize>();
	return (
		<div className="slds-button-group-row">
			{SIZES.map((size) => (
				<Button
					key={size}
					label={`Open ${size} modal`}
					onClick={() => setOpenSize(size)}
				/>
			))}
			{SIZES.map((size) => (
				<Modal
					key={size}
					heading={`Modal Header ${size}`}
					isOpen={openSize === size}
					onRequestClose={() => setOpenSize(undefined)}
					size={size}
				>
					<section className="slds-p-around_medium">
						<p>
							Sit nulla est ex deserunt exercitation anim occaecat. Nostrud
							ullamco deserunt aute id consequat veniam incididunt duis in sint
							irure nisi.
						</p>
					</section>
				</Modal>
			))}
		</div>
	);
};

export default Sizes;
