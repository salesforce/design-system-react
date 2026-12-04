import Toast from '@salesforce/design-system-react/components/toast';

export default function ToastAllVariants() {
	return (
		<div className="slds-grid slds-grid_vertical slds-gutters">
			<Toast
				dismissible
				variant="info"
				labels={{ heading: 'Info', details: 'Information message' }}
			/>
			<Toast
				dismissible
				variant="success"
				labels={{ heading: 'Success', details: 'Success message' }}
			/>
			<Toast
				dismissible
				variant="warning"
				labels={{ heading: 'Warning', details: 'Warning message' }}
			/>
			<Toast
				dismissible
				variant="error"
				labels={{ heading: 'Error', details: 'Error message' }}
			/>
		</div>
	);
}
