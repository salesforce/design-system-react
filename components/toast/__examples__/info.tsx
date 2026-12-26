import { Toast, ToastContainer } from '@salesforce/design-system-react';

export default function ToastInfo() {
	return (
		<ToastContainer>
			<Toast
				dismissible
				labels={{
					heading: '26 potential duplicate leads were found.',
					headingLink: 'Select Leads to Merge',
				}}
				onClickHeadingLink={() => {}}
			/>
		</ToastContainer>
	);
}
