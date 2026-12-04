import ProgressBar from '@salesforce/design-system-react/components/progress-bar';

export default function ProgressBarColor() {
	return (
		<div>
			<span>Color: success</span>
			<ProgressBar id="progress-bar-success" value={75} color="success" />
		</div>
	);
}
