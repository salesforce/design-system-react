import Tooltip, {
	type TooltipAlign,
} from '@salesforce/design-system-react/components/tooltip';
import Button from '@salesforce/design-system-react/components/button';

const alignments: TooltipAlign[] = [
	'top',
	'top left',
	'top right',
	'right',
	'right top',
	'right bottom',
	'bottom',
	'bottom left',
	'bottom right',
	'left',
	'left top',
	'left bottom',
];

export default function TooltipAllAlignments() {
	return (
		<div
			style={{
				display: 'grid',
				gridTemplateColumns: 'repeat(3, 1fr)',
				gap: '60px',
				padding: '80px',
			}}
		>
			{alignments.map((alignment) => (
				<div key={alignment} style={{ textAlign: 'center' }}>
					<Tooltip
						content={`Aligned: ${alignment}`}
						align={alignment}
						isOpen
						id={`tooltip-${alignment.replace(' ', '-')}`}
						trigger={<Button label={alignment} />}
					/>
				</div>
			))}
		</div>
	);
}
