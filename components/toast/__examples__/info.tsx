import Toast from '@salesforce/design-system-react/components/toast';
import ToastContainer from '@salesforce/design-system-react/components/toast/container';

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
