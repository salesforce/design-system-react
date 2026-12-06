import { useState } from 'react';
import { Button, Toast, ToastContainer } from '@salesforce/design-system-react';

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
