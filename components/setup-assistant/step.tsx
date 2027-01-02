/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import React, {
	type ReactNode,
	type CSSProperties,
	type MouseEvent,
} from 'react';
import classNames from 'classnames';

import assign from 'lodash.assign';

// This component's `checkProps` which issues warnings to developers about properties
// when in development mode (similar to React's built in development tools)
import checkProps from './check-props';
import componentDoc from './component.json';

import Button from '../button';
import ProgressRing from '../progress-ring';

import Icon, { type IconProps } from '../icon';

import { SETUP_ASSISTANT_STEP } from '../../utilities/constants';
import isElementOfType from '../../utilities/is-element-of-type';
import generateId from '../../utilities/generate-id';
import type { ClassNameValue } from '../../types/common';

export interface SetupAssistantStepAssistiveText {
	/** Button that examples a step */
	expandStep?: string;
}

/** @deprecated Use `SetupAssistantStepAssistiveText`. 11.0.0 removes `StepAssistiveText`. */
export type StepAssistiveText = SetupAssistantStepAssistiveText;

/**
 * Data passed to `onToggleIsOpen`
 */
export interface SetupAssistantStepToggleData {
	/** Index of the step within the Setup Assistant (set by the parent `SetupAssistant`) */
	index?: number;
	/** Requested (next) open state: `true` to expand the step, `false` to collapse it */
	isOpen: boolean;
	/** Props of the step being toggled */
	step: SetupAssistantStepProps;
}

/** @deprecated Use `SetupAssistantStepToggleData`. 11.0.0 removes `StepToggleData`. */
export type StepToggleData = SetupAssistantStepToggleData;

export interface SetupAssistantStepProps {
	/**
	 * **Assistive text for accessibility**
	 * This object is merged with the default props object on every render.
	 * * `expandStep`: Button that examples a step
	 */
	assistiveText?: SetupAssistantStepAssistiveText;
	/**
	 * CSS class names to be added to the container element. `array`, `object`, or `string` are accepted.
	 */
	className?: ClassNameValue;
	/**
	 * Detailed description of the step
	 */
	description?: string | ReactNode;
	/**
	 * Estimated time for completing the step
	 */
	estimatedTime?: string | ReactNode;
	/**
	 * Heading for the step
	 */
	heading?: string | ReactNode;
	/**
	 * HTML id for component.
	 */
	id?: string;
	/**
	 * Dictates whether the step can be expanded / collapsed
	 */
	isExpandable?: boolean;
	/**
	 * Expanded state of an `isExpandable` step when it is controlled. When set, the step only expands and
	 * collapses when this prop changes: update it from `onToggleIsOpen` (or the parent's
	 * `onStepToggleIsOpen`). Leave it `undefined` for an uncontrolled step (see `defaultIsOpen`).
	 */
	isOpen?: boolean;
	/**
	 * Initial expanded state of an uncontrolled `isExpandable` step (`isOpen` is `undefined`). Defaults to `false`.
	 */
	defaultIsOpen?: boolean;
	/**
	 * A step's available action(s). Typically a Button, Button of variant "link," or Checkbox of variant "toggle"
	 */
	action?: ReactNode;
	/**
	 * Step content shown when an expandable step is open. Typically a ProgressIndicator and/or ScopedNotification component
	 */
	content?: ReactNode;
	/**
	 * Content within the media figure. Expects an Icon or ProgressRing component. An Icon is rendered at size `small`.
	 */
	figure?: ReactNode;
	/** @deprecated Use `action` instead. */
	onRenderAction?: () => ReactNode;
	/** @deprecated Use `content` instead. */
	onRenderContent?: () => ReactNode;
	/** @deprecated Use `figure` instead. */
	onRenderFigure?: () => ReactNode;
	/**
	 * Called when the step requests to expand / collapse, controlled or not. `data.isOpen` is the
	 * requested (next) state. Set by the parent `SetupAssistant` from `onStepToggleIsOpen` unless the
	 * step passes its own.
	 */
	onToggleIsOpen?: (
		event: MouseEvent,
		data: SetupAssistantStepToggleData
	) => void;
	/**
	 * Percentage of step completed. No progress indicator will be shown for the step unless this is provided
	 */
	progress?: number;
	/**
	 * Display number for the step. Only appears if progress indicator is enabled. Determined automatically by parent if not provided.
	 */
	stepNumber?: number;
}

/** @deprecated Use `SetupAssistantStepProps`. 11.0.0 removes `StepProps`. */
export type StepProps = SetupAssistantStepProps;

/** Props the parent `SetupAssistant` injects. They aren't part of the public props. */
export interface SetupAssistantStepInjectedProps {
	/** Index of the step within the Setup Assistant */
	index?: number;
}

/** @deprecated Use `SetupAssistantStepInjectedProps`. 11.0.0 removes `StepInjectedProps`. */
export type StepInjectedProps = SetupAssistantStepInjectedProps;

interface StepState {
	isOpen: boolean;
}

const defaultProps: Partial<SetupAssistantStepProps> = {
	assistiveText: { expandStep: 'Expand Step' },
};

/**
 * Setup Assistant Step component is used to specify individual items within the Setup Assistant
 * filled with learning and task links along with a recommended sequence that may have progress tracking
 */
class Step extends React.Component<
	SetupAssistantStepProps & SetupAssistantStepInjectedProps,
	StepState
> {
	static displayName = SETUP_ASSISTANT_STEP;

	static defaultProps = defaultProps;

	generatedId: string;

	constructor(
		props: SetupAssistantStepProps & SetupAssistantStepInjectedProps
	) {
		super(props);
		this.generatedId = generateId();
		this.state = {
			isOpen: props.defaultIsOpen ?? false,
		};
		checkProps(SETUP_ASSISTANT_STEP, { ...this.props }, componentDoc);
	}

	getId() {
		return this.props.id || this.generatedId;
	}

	getIsOpen() {
		return this.props.isOpen !== undefined
			? this.props.isOpen
			: this.state.isOpen;
	}

	// Controlled when `isOpen` is set: the step reports the requested state and waits for the prop.
	toggleIsOpen = (event: MouseEvent) => {
		const isOpen = !this.getIsOpen();

		if (this.props.isOpen === undefined) {
			this.setState({ isOpen });
		}

		this.props.onToggleIsOpen?.(event, {
			index: this.props.index,
			isOpen,
			step: this.props,
		});
	};

	renderMediaContent() {
		return (
			<React.Fragment>
				<div className="slds-setup-assistant__step-summary-content slds-media__body">
					<h3 className="slds-setup-assistant__step-summary-title slds-text-heading_small">
						{this.props.isExpandable ? (
							<Button
								aria-controls={`${this.getId()}-detail-content`}
								aria-expanded={this.getIsOpen()}
								className="slds-button_reset"
								label={this.props.heading}
								onClick={this.toggleIsOpen}
								variant="base"
							/>
						) : (
							this.props.heading
						)}
					</h3>
					<p>{this.props.description}</p>
				</div>
				<div className="slds-media__figure slds-media__figure_reverse">
					{this.props.action ?? this.props.onRenderAction?.() ?? null}
					{this.props.estimatedTime ? (
						<p
							className={classNames(
								'slds-text-align_right',
								'slds-text-color_weak',
								{
									'slds-p-top_medium':
										this.props.action !== undefined ||
										this.props.onRenderAction !== undefined,
								}
							)}
						>
							{this.props.estimatedTime}
						</p>
					) : null}
				</div>
			</React.Fragment>
		);
	}

	renderSummary() {
		let figure: ReactNode;
		let progressRingTheme: 'active' | 'complete' | undefined;

		if (
			this.props.progress !== undefined &&
			this.props.progress > 0 &&
			this.props.progress < 100
		) {
			progressRingTheme = 'active';
		} else if (this.props.progress === 100) {
			progressRingTheme = 'complete';
		}

		if (this.props.figure !== undefined || this.props.onRenderFigure) {
			const renderedFigure =
				this.props.figure ?? this.props.onRenderFigure?.() ?? null;

			if (isElementOfType<IconProps>(renderedFigure, Icon)) {
				const figureProps = renderedFigure.props;
				let containerStyle: CSSProperties = {
					position: 'relative',
					top: this.props.isExpandable ? '5px' : '-3px',
				};

				if (figureProps.containerStyle) {
					containerStyle = {
						...containerStyle,
						...figureProps.containerStyle,
					};
				}

				const clonedFigure = React.cloneElement(renderedFigure, {
					...figureProps,
					containerStyle,
					size: 'small',
				});
				figure = <div className="slds-media__figure">{clonedFigure}</div>;
			} else {
				figure = renderedFigure;
			}
		} else if (this.props.progress !== undefined) {
			figure = (
				<div className="slds-media__figure">
					<ProgressRing
						hasIcon
						icon={this.props.progress === 100 ? null : this.props.stepNumber}
						flowDirection="fill"
						size="large"
						theme={progressRingTheme}
						value={this.props.progress}
					/>
				</div>
			);
		}

		return (
			<div className="slds-setup-assistant__step-summary">
				<div className="slds-media">
					{figure}
					{this.props.isExpandable || this.props.progress !== undefined ? (
						<div className="slds-media__body slds-m-top_x-small">
							<div className="slds-media">{this.renderMediaContent()}</div>
						</div>
					) : (
						this.renderMediaContent()
					)}
				</div>
			</div>
		);
	}

	render() {
		const assistiveText = assign(
			{},
			defaultProps.assistiveText,
			this.props.assistiveText
		);
		return (
			<li
				className={classNames(
					'slds-setup-assistant__item',
					this.props.className
				)}
				id={this.getId()}
			>
				<article className="slds-setup-assistant__step">
					{this.props.isExpandable ? (
						<div
							className={classNames('slds-summary-detail', {
								'slds-is-open': this.getIsOpen(),
							})}
						>
							<Button
								assistiveText={{ icon: assistiveText.expandStep }}
								aria-controls={`${this.getId()}-detail-content`}
								aria-expanded={this.getIsOpen()}
								className="slds-m-right_x-small slds-m-top_x-small"
								iconCategory="utility"
								iconClassName="slds-summary-detail__action-icon"
								iconName="switch"
								onClick={this.toggleIsOpen}
								variant="icon"
							/>
							<div className="slds-container_fluid">
								<div className="slds-summary-detail__title">
									{this.renderSummary()}
								</div>
								<div
									className="slds-summary-detail__content"
									id={`${this.getId()}-detail-content`}
								>
									<div className="slds-setup-assistant__step-detail">
										{this.props.content ??
											this.props.onRenderContent?.() ??
											null}
									</div>
								</div>
							</div>
						</div>
					) : (
						this.renderSummary()
					)}
				</article>
			</li>
		);
	}
}

// The public type hides the props that `SetupAssistant` injects
const PublicStep: React.ComponentType<SetupAssistantStepProps> = Step;

export default PublicStep;
