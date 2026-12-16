import { useState } from 'react';
import {
	ProgressIndicator,
	type ProgressIndicatorStep,
	type ProgressIndicatorStepEventData,
} from '@salesforce/design-system-react';

const steps: ProgressIndicatorStep[] = [
	{ id: 0, label: 'label #1' },
	{ id: 1, label: 'label #2' },
	{ id: 2, label: 'label #3' },
	{ id: 3, label: 'label #4' },
	{ id: 4, label: 'label #5' },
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
export default function ProgressIndicatorVertical() {
	const [selectedStep, setSelectedStep] = useState(0);

	const handleStepEvent = (
		_event: unknown,
		data: ProgressIndicatorStepEventData
	) => {
		setSelectedStep(Number(data.step.id));
	};

	return (
		<div style={{ padding: '4rem 1rem 0px' }}>
			<ProgressIndicator
				id="vertical-progress-indicator"
				onStepClick={handleStepEvent}
				orientation="vertical"
				steps={steps.map((step, index) => ({
					...step,
					status: getStatus(index, selectedStep),
				}))}
				selectedStep={selectedStep}
			/>
		</div>
	);
}
