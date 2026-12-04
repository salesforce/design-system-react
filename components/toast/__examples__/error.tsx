import Toast from '@salesforce/design-system-react/components/toast';
import ToastContainer from '@salesforce/design-system-react/components/toast/container';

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
