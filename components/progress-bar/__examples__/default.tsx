import { ProgressBar } from '@salesforce/design-system-react';

export default function ProgressBarDefault() {
	return (
		<div>
			<ProgressBar id="progress-bar" value={75} />
		</div>
	);
}
