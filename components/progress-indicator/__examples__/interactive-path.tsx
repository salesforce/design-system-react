import { useState } from 'react';
import {
	ProgressIndicator,
	type ProgressIndicatorStepEventData,
} from '@salesforce/design-system-react';

const stages = [
	{ id: 0, label: 'Contacted' },
	{ id: 1, label: 'Open' },
	{ id: 2, label: 'Unqualified' },
	{ id: 3, label: 'Nurturing' },
	{ id: 4, label: 'Closed' },
];

// Click a stage, or Tab to the path and use the arrow keys
export default function ProgressIndicatorInteractivePath() {
	const [currentStage, setCurrentStage] = useState(1);

	const handleStepClick = (
		_event: unknown,
		{ step }: ProgressIndicatorStepEventData
	) => {
		const stageIndex = stages.findIndex((s) => s.id === step.id);
		if (stageIndex !== -1) {
			setCurrentStage(stageIndex);
		}
	};

	return (
		<ProgressIndicator
			type="path"
			steps={stages.map((stage, index) => ({
				...stage,
				status: index < currentStage ? ('completed' as const) : undefined,
			}))}
			selectedStep={currentStage}
			onStepClick={handleStepClick}
		/>
	);
}
