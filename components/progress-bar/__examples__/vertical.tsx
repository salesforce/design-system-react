import ProgressBar from '@salesforce/design-system-react/components/progress-bar';

export default function ProgressBarVertical() {
	return (
		<div>
			<ProgressBar
				id="progress-bar-vertical"
				value={60}
				orientation="vertical"
				style={{ height: '200px' }}
			/>
		</div>
	);
}
