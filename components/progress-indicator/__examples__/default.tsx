import { useState } from 'react';
import {
	ProgressIndicator,
	type ProgressIndicatorStep,
	type ProgressIndicatorStepEventData,
} from '@salesforce/design-system-react';

const initialSteps: ProgressIndicatorStep[] = [
	{
		id: 0,
		label: 'tooltip label #1',
		assistiveText: 'This is custom text in the assistive text key',
	},
	{ id: 1, label: 'tooltip label #2' },
	{ id: 2, label: 'tooltip label #3' },
	{ id: 3, label: 'tooltip label #4' },
	{ id: 4, label: 'tooltip label #5' },
];

// A step is completed before the selected one, and disabled beyond the next one
const getStatus = (
	index: number,
	selectedId: number
): ProgressIndicatorStep['status'] => {
	if (index < selectedId) return 'completed';
	return index > selectedId + 1 ? 'disabled' : undefined;
};

/*
 * This example allows you to select the next step and only the next step. Typically, Progress Indicator should be paired with a modal and form errors should be explained outside of this component.
 */
export default function ProgressIndicatorDefault() {
	const [selectedStep, setSelectedStep] = useState(0);

	const handleStepEvent = (
		_event: unknown,
		data: ProgressIndicatorStepEventData
	) => {
		setSelectedStep(Number(data.step.id));
	};

	const steps = initialSteps.map((step, index) => ({
		...step,
		...(index === 0 && selectedStep > 0
			? { assistiveText: `${step.assistiveText} - Completed` }
			: {}),
		status: getStatus(index, selectedStep),
	}));

	return (
		<div style={{ padding: '4rem 1rem 0px' }}>
			<ProgressIndicator
				id="example-progress-indicator"
				onStepClick={handleStepEvent}
				steps={steps}
				selectedStep={selectedStep}
			/>
		</div>
	);
}
