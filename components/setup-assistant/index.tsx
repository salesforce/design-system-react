/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import React, { useId, type ReactNode, type MouseEvent } from 'react';
import classNames from 'classnames';
import { SETUP_ASSISTANT } from '../../utilities/constants';
import isElementOfType from '../../utilities/is-element-of-type';
import type { ChildrenOf } from '../../types/common';
import SetupAssistantStep, {
	type SetupAssistantStepProps,
	type SetupAssistantStepInjectedProps,
} from './step';

/**
 * Event data for step toggle
 */
export interface SetupAssistantStepToggleEventData {
	/** Index of the toggled step within the Setup Assistant */
	index: number;
	/** Requested (next) open state: `true` to expand the step, `false` to collapse it */
	isOpen: boolean;
	/** Props of the step being toggled */
	step: SetupAssistantStepProps;
}

/** @deprecated Use `SetupAssistantStepToggleEventData`. 11.0.0 removes `StepToggleEventData`. */
export type StepToggleEventData = SetupAssistantStepToggleEventData;

/**
 * Props for the SetupAssistant component
 */
interface SetupAssistantBaseProps {
	/** `SetupAssistantStep` elements. Other children are ignored. */
	children?: ChildrenOf<SetupAssistantStepProps>;
	/** CSS classes */
	className?: string | string[] | Record<string, boolean>;
	/** HTML id */
	id?: string;
	/** Called when a step requests to expand / collapse. `data.isOpen` is the requested (next) state. */
	onStepToggleIsOpen?: (
		event: MouseEvent,
		data: SetupAssistantStepToggleEventData
	) => void;
}

/** A bare list of steps. There is no header to hold a progress bar. */
interface SetupAssistantListProps {
	/** Whether the assistant has card styling */
	isCard?: false;
	progressBar?: never;
}

/** A card with a header, which holds the progress bar. */
interface SetupAssistantCardProps {
	/** Whether the assistant has card styling */
	isCard: true;
	/** Progress bar component, shown in the card header */
	progressBar?: ReactNode;
}

/**
 * Props for the SetupAssistant component: a union on `isCard`, because only
 * the card has a header to show `progressBar` in.
 */
export type SetupAssistantProps = SetupAssistantBaseProps &
	(SetupAssistantListProps | SetupAssistantCardProps);

/**
 * Setup Assistant provides Administrators with a centralized list of tasks for
 * onboarding organizations, clouds, or features within the Salesforce Platform.
 */
const SetupAssistant = ({
	children,
	className,
	id: propId,
	isCard = false,
	onStepToggleIsOpen,
	progressBar,
}: SetupAssistantProps): React.ReactElement => {
	const generatedId = useId();
	const id = propId || generatedId;

	const steps = (
		<ol id={id} className={classNames('slds-setup-assistant', className)}>
			{React.Children.map(children, (child, i) => {
				if (
					!isElementOfType<SetupAssistantStepProps>(child, SetupAssistantStep)
				) {
					return null;
				}
				// The step's own `onToggleIsOpen` and `stepNumber` win
				return React.cloneElement<
					SetupAssistantStepProps & SetupAssistantStepInjectedProps
				>(child, {
					index: i,
					// `data.index` is always set for steps inside a SetupAssistant
					onToggleIsOpen:
						onStepToggleIsOpen &&
						((event, data) =>
							onStepToggleIsOpen(event, { ...data, index: data.index ?? i })),
					stepNumber: i + 1,
					...child.props,
				});
			})}
		</ol>
	);

	if (isCard) {
		return (
			<section className="slds-card">
				<header className="slds-theme_shade slds-p-around_medium slds-m-bottom_small">
					{progressBar}
				</header>
				{steps}
			</section>
		);
	}

	return <>{steps}</>;
};

SetupAssistant.displayName = SETUP_ASSISTANT;

export default SetupAssistant;
