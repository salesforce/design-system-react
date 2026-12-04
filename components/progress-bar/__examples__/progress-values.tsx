import ProgressBar from '@salesforce/design-system-react/components/progress-bar';

export default function ProgressBarValues() {
	return (
		<div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
			<ProgressBar value={0} labels={{ label: 'Not Started' }} />
			<ProgressBar value={25} labels={{ label: 'Getting Started' }} />
			<ProgressBar value={50} labels={{ label: 'Halfway There' }} />
			<ProgressBar value={75} labels={{ label: 'Almost Done' }} />
			<ProgressBar
				value={100}
				color="success"
				labels={{ label: 'Complete!' }}
			/>
		</div>
	);
}
