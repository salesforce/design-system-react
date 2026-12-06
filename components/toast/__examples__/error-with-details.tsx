import { Toast, ToastContainer } from '@salesforce/design-system-react';

export default function ToastErrorWithDetails() {
	return (
		<ToastContainer>
			<Toast
				dismissible
				labels={{
					heading:
						"You've encountered some errors when trying to save edits to Samuel Smith.",
					details:
						"Here's some detail of what happened, being very descriptive and transparent.",
				}}
				variant="error"
			/>
		</ToastContainer>
	);
}
