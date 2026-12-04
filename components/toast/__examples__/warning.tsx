import Toast from '@salesforce/design-system-react/components/toast';
import ToastContainer from '@salesforce/design-system-react/components/toast/container';

export default function ToastWarning() {
	return (
		<ToastContainer>
			<Toast
				dismissible
				labels={{
					heading: 'Can’t share file “report-q3.pdf” with the selected users.',
				}}
				variant="warning"
			/>
		</ToastContainer>
	);
}
