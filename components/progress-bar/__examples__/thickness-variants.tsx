import ProgressBar from '@salesforce/design-system-react/components/progress-bar';

export default function ProgressBarThicknessVariants() {
	return (
		<div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
			<div>
				<p style={{ marginBottom: '0.5rem' }}>X-Small</p>
				<ProgressBar value={50} thickness="x-small" />
			</div>
			<div>
				<p style={{ marginBottom: '0.5rem' }}>Small</p>
				<ProgressBar value={50} thickness="small" />
			</div>
			<div>
				<p style={{ marginBottom: '0.5rem' }}>Medium</p>
				<ProgressBar value={50} thickness="medium" />
			</div>
			<div>
				<p style={{ marginBottom: '0.5rem' }}>Large</p>
				<ProgressBar value={50} thickness="large" />
			</div>
		</div>
	);
}
