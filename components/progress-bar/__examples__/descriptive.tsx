import ProgressBar from '@salesforce/design-system-react/components/progress-bar';

export default function ProgressBarDescriptive() {
	return (
		<div>
			<ProgressBar
				id="setup-progress-bar"
				value={90}
				labels={{ label: 'Einstein Setup Assistant' }}
			/>
		</div>
	);
}
