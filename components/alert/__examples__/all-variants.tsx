import Alert from '@salesforce/design-system-react/components/alert';

export default function AlertAllVariants() {
	return (
		<div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
			<Alert
				variant="info"
				labels={{ heading: 'Info: Neutral information message' }}
			/>
			<Alert
				variant="warning"
				labels={{ heading: 'Warning: Please pay attention to this' }}
			/>
			<Alert
				variant="error"
				labels={{ heading: 'Error: Something went wrong' }}
			/>
			<Alert
				variant="offline"
				labels={{ heading: 'Offline: No internet connection' }}
			/>
		</div>
	);
}
