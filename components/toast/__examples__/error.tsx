import { Toast, ToastContainer } from '@salesforce/design-system-react';

export default function ToastError() {
	return (
		<ToastContainer>
			<Toast
				dismissible
				labels={{
					heading:
						'Can’t save lead “Sally Wong” because another lead has the same name.',
				}}
				variant="error"
			/>
		</ToastContainer>
	);
}
