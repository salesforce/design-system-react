/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// Type-level regression tests, checked by `npm run typecheck`. Each
// `@ts-expect-error` fails the build if the line below it stops erroring.
// 11.0.0 removed the unprefixed type aliases that the release candidates
// deprecated. The prefixed names are the same types.

import type {
	DynamicIconScorePolarity,
	DynamicIconStrengthLevel,
	DynamicIconTrendDirection,
	// @ts-expect-error 11.0.0 removed `ScorePolarity`; use `DynamicIconScorePolarity`
	ScorePolarity,
	// @ts-expect-error 11.0.0 removed `StrengthLevel`; use `DynamicIconStrengthLevel`
	StrengthLevel,
	// @ts-expect-error 11.0.0 removed `TrendDirection`; use `DynamicIconTrendDirection`
	TrendDirection,
} from '../dynamic-icon';
import type {
	ButtonIconPosition,
	// @ts-expect-error 11.0.0 removed `IconPosition`; use `ButtonIconPosition`
	IconPosition,
} from '../button';
import type {
	IconInlineData,
	IconSvgProps,
	// @ts-expect-error 11.0.0 removed `InlineIconData`; use `IconInlineData`
	InlineIconData,
	// @ts-expect-error 11.0.0 removed `UtilityIconProps`; use `IconSvgProps`
	UtilityIconProps,
} from '../icon';
import type {
	ProgressIndicatorStep,
	ProgressIndicatorStepEventData,
	ProgressIndicatorStepStatus,
	// @ts-expect-error 11.0.0 removed `ProgressStep`; use `ProgressIndicatorStep`
	ProgressStep,
	// @ts-expect-error 11.0.0 removed `ProgressStepStatus`; use `ProgressIndicatorStepStatus`
	ProgressStepStatus,
	// @ts-expect-error 11.0.0 removed `StepEventData`; use `ProgressIndicatorStepEventData`
	StepEventData,
} from '../progress-indicator';
import type {
	SetupAssistantStepToggleEventData,
	// @ts-expect-error 11.0.0 removed `StepToggleEventData`; use `SetupAssistantStepToggleEventData`
	StepToggleEventData,
} from '../setup-assistant';
import type {
	SetupAssistantStepAssistiveText,
	SetupAssistantStepInjectedProps,
	SetupAssistantStepProps,
	SetupAssistantStepToggleData,
	// @ts-expect-error 11.0.0 removed `StepAssistiveText`; use `SetupAssistantStepAssistiveText`
	StepAssistiveText,
	// @ts-expect-error 11.0.0 removed `StepInjectedProps`; use `SetupAssistantStepInjectedProps`
	StepInjectedProps,
	// @ts-expect-error 11.0.0 removed `StepProps`; use `SetupAssistantStepProps`
	StepProps,
	// @ts-expect-error 11.0.0 removed `StepToggleData`; use `SetupAssistantStepToggleData`
	StepToggleData,
} from '../setup-assistant/step';
import type {
	// @ts-expect-error 11.0.0 removed `ControlProps`; use `PageHeaderControlProps`
	ControlProps,
	PageHeaderControlProps,
} from '../page-header/control';
import type {
	ColorPickerErrors,
	ColorPickerHSV,
	ColorPickerRGB,
	ColorPickerWorkingColor,
	// @ts-expect-error 11.0.0 removed `ColorErrors`; use `ColorPickerErrors`
	ColorErrors,
	// @ts-expect-error 11.0.0 removed `HSV`; use `ColorPickerHSV`
	HSV,
	// @ts-expect-error 11.0.0 removed `RGB`; use `ColorPickerRGB`
	RGB,
	// @ts-expect-error 11.0.0 removed `WorkingColor`; use `ColorPickerWorkingColor`
	WorkingColor,
} from '../color-picker';
import type {
	// @ts-expect-error 11.0.0 removed `TabChildProps`; use `TabsPanelProps`
	TabChildProps,
} from '../tabs';
import type { TabsPanelProps } from '../tabs/panel';
import type {
	// @ts-expect-error 11.0.0 removed `FileChildProps`; use `FileProps`
	FileChildProps,
} from '../files';
import type { FileProps } from '../files/file';

export type RemovedTypeAliases = [
	ScorePolarity,
	StrengthLevel,
	TrendDirection,
	IconPosition,
	InlineIconData,
	UtilityIconProps,
	ProgressStep,
	ProgressStepStatus,
	StepEventData,
	StepToggleEventData,
	StepAssistiveText,
	StepInjectedProps,
	StepProps,
	StepToggleData,
	ControlProps,
	ColorErrors,
	HSV,
	RGB,
	WorkingColor,
	TabChildProps,
	FileChildProps,
];

export type ReplacementTypes = [
	DynamicIconScorePolarity,
	DynamicIconStrengthLevel,
	DynamicIconTrendDirection,
	ButtonIconPosition,
	IconInlineData,
	IconSvgProps,
	ProgressIndicatorStep,
	ProgressIndicatorStepEventData,
	ProgressIndicatorStepStatus,
	SetupAssistantStepToggleEventData,
	SetupAssistantStepAssistiveText,
	SetupAssistantStepInjectedProps,
	SetupAssistantStepProps,
	SetupAssistantStepToggleData,
	PageHeaderControlProps,
	ColorPickerErrors,
	ColorPickerHSV,
	ColorPickerRGB,
	ColorPickerWorkingColor,
	TabsPanelProps,
	FileProps,
];
