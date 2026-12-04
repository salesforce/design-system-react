import { useState } from 'react';
import ProgressIndicator, {
	type ProgressStep,
	type StepEventData,
} from '@salesforce/design-system-react/components/progress-indicator';

const stages: ProgressStep[] = [
	{ id: 0, label: 'Contacted' },
	{ id: 1, label: 'Open' },
	{ id: 2, label: 'Unqualified' },
	{ id: 3, label: 'Nurturing' },
	{ id: 4, label: 'Closed' },
];

/*
 * With `type="path"`, the steps render as the stages of a path. Clicking a stage makes it the current stage, and the stages before it complete. The path is a single tab stop; the arrow keys move between stages.
 */
export default function ProgressIndicatorPath() {
	const [selectedStep, setSelectedStep] = useState(1);

	const handleStepClick = (_event: unknown, data: StepEventData) => {
		setSelectedStep(Number(data.step.id));
	};

	return (
		<ProgressIndicator
			id="path-progress-indicator"
			onStepClick={handleStepClick}
			selectedStep={selectedStep}
			steps={stages.map((stage, index) => ({
				...stage,
				status: index < selectedStep ? 'completed' : undefined,
			}))}
			type="path"
		/>
	);
}
