import { ProgressBar } from '@salesforce/design-system-react';

export default function ProgressBarRadius() {
	return (
		<div>
			<span>Radius: circular</span>
			<ProgressBar id="progress-bar-circular" value={75} radius="circular" />
		</div>
	);
}
