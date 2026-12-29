import { Toast, ToastContainer } from '@salesforce/design-system-react';

export default function ToastSuccess() {
	return (
		<ToastContainer>
			<Toast
				dismissible
				labels={{
					heading: [
						'Account ',
						<a key="acme-100" href="#acme-100">
							ACME - 100
						</a>,
						' widgets was created.',
					],
				}}
				variant="success"
			/>
		</ToastContainer>
	);
}
