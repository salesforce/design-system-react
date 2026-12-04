import Toast from '@salesforce/design-system-react/components/toast';
import ToastContainer from '@salesforce/design-system-react/components/toast/container';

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
