import { useState } from 'react';
import {
	ProgressIndicator,
	type ProgressIndicatorStepEventData,
} from '@salesforce/design-system-react';

const steps = [
	{ id: 0, label: 'Step 1: Introduction' },
	{ id: 1, label: 'Step 2: Configuration' },
	{ id: 2, label: 'Step 3: Review' },
	{ id: 3, label: 'Step 4: Confirmation' },
	{ id: 4, label: 'Step 5: Complete' },
];

export default function ProgressIndicatorInteractive() {
	const [currentStep, setCurrentStep] = useState(0);

	const handleStepClick = (
		_event: unknown,
		{ step }: ProgressIndicatorStepEventData
	) => {
		const stepIndex = steps.findIndex((s) => s.id === step.id);
		if (stepIndex !== -1) {
			setCurrentStep(stepIndex);
		}
	};

	return (
		<div>
			<ProgressIndicator
				steps={steps.map((step, index) => ({
					...step,
					status: index < currentStep ? ('completed' as const) : undefined,
				}))}
				selectedStep={currentStep}
				onStepClick={handleStepClick}
			/>
			<div className="slds-m-top_large slds-grid slds-grid_align-center">
				<button
					className="slds-button slds-button_neutral slds-m-right_small"
					onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
					disabled={currentStep === 0}
				>
					Previous
				</button>
				<button
					className="slds-button slds-button_brand"
					onClick={() =>
						setCurrentStep(Math.min(steps.length - 1, currentStep + 1))
					}
					disabled={currentStep === steps.length - 1}
				>
					Next
				</button>
			</div>
		</div>
	);
}
