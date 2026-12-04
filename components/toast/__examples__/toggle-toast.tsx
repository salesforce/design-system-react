import { useState } from 'react';
import Button from '@salesforce/design-system-react/components/button';
import Toast from '@salesforce/design-system-react/components/toast';
import ToastContainer from '@salesforce/design-system-react/components/toast/container';

export default function ToastToggle() {
	const [isOpen, setIsOpen] = useState(true);

	return (
		<div>
			<ToastContainer>
				{isOpen ? (
					<Toast
						dismissible
						labels={{
							heading: '26 potential duplicate leads were found.',
							headingLink: 'Select Leads to Merge',
						}}
						onClickHeadingLink={() => {}}
						onRequestClose={() => setIsOpen(false)}
					/>
				) : null}
			</ToastContainer>
			<Button label="Toggle toast" onClick={() => setIsOpen(!isOpen)} />
		</div>
	);
}
