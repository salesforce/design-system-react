/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import type { ProgressIndicatorProps } from './index';

/**
 * The props that `checkProps` reads. Step arrays are passed as whether they have any items.
 */
export interface CheckedProps extends Pick<
	ProgressIndicatorProps,
	'orientation' | 'tooltipPosition' | 'type' | 'variant'
> {
	/** Whether the removed `completedSteps` was passed */
	hasRemovedCompletedSteps: boolean;
	/** Whether the removed `disabledSteps` was passed */
	hasRemovedDisabledSteps: boolean;
	/** Whether the removed `errorSteps` was passed */
	hasRemovedErrorSteps: boolean;
	/** Whether `steps` was passed but is not a valid array of steps */
	hasInvalidSteps: boolean;
	/** Whether `selectedStep` is a step object without an `id` (no longer matched by its content) */
	hasSelectedStepWithoutId: boolean;
	/** Whether any step passes the removed `onRenderSetupAssistantAction` */
	hasRemovedSetupAssistantAction: boolean;
	tooltipIsOpenSteps: boolean;
}

/**
 * Development-only prop checker that warns about props that `type="path"` ignores
 * and about deprecated step fields.
 */
declare function checkProps(
	componentName: string,
	props: CheckedProps,
	jsonDoc?: Record<string, unknown>
): void;

export default checkProps;
