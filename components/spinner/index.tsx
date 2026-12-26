/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import { forwardRef, useEffect, type CSSProperties } from 'react';
import classNames from 'classnames';
import { SPINNER } from '../../utilities/constants';
import checkProps from './check-props';
import componentDoc from './component.json';

/**
 * Spinner size options
 */
export type SpinnerSize = 'xx-small' | 'x-small' | 'small' | 'medium' | 'large';

/**
 * Spinner color variant
 */
export type SpinnerVariant = 'base' | 'brand' | 'inverse';

/**
 * Where the spinner sits: in a container (`container`), inline in the document flow
 * (`inline`), or inside an input field (`input`).
 */
export type SpinnerPlacement = 'container' | 'inline' | 'input';

/**
 * Assistive text for Spinner
 */
export interface SpinnerAssistiveText {
	/** Text read by screen readers */
	label?: string;
}

/**
 * Props for the Spinner component
 */
interface SpinnerBaseProps {
	/** Assistive text for accessibility */
	assistiveText?: SpinnerAssistiveText;
	/**
	 * CSS classes for the root element: the `.slds-spinner_container` div, or the
	 * `.slds-spinner` div when `hasContainer` is `false`.
	 */
	className?: string | string[] | Record<string, boolean>;
	/** CSS classes for the `.slds-spinner` div */
	classNameSpinner?: string | string[] | Record<string, boolean>;
	/** Render inside a container div */
	hasContainer?: boolean;
	/** Unique identifier */
	id?: string;
	/** Add 300ms delay before showing */
	isDelayed?: boolean;
	/** Size of the spinner */
	size?: SpinnerSize;
	/** Styles for the root element (see `className`) */
	style?: CSSProperties;
	/** Color variant */
	variant?: SpinnerVariant;
}

/**
 * Props for the Spinner component
 */
export type SpinnerProps = SpinnerBaseProps & {
	/** Where the spinner sits. Defaults to `container`. */
	placement?: SpinnerPlacement;
};

/**
 * Props removed from the public API. Still destructured so they are ignored,
 * and reported by `checkProps`.
 */
interface SpinnerRemovedProps {
	containerClassName?: unknown;
	containerStyle?: unknown;
	isInline?: unknown;
	isInput?: unknown;
}

const defaultAssistiveText: SpinnerAssistiveText = { label: 'Loading...' };

/**
 * Spinners are CSS loading indicators that should be shown when retrieving data
 * or performing slow computations.
 */
const Spinner = forwardRef<HTMLDivElement, SpinnerProps>((props, ref) => {
	const {
		assistiveText = defaultAssistiveText,
		className,
		classNameSpinner,
		hasContainer = true,
		id,
		isDelayed = false,
		placement = 'container',
		size = 'medium',
		style,
		variant = 'base',
		// Removed in 11.0.0. Ignored, and reported by `checkProps`.
		containerClassName,
		containerStyle,
		isInline,
		isInput,
	}: SpinnerProps & SpinnerRemovedProps = props;
	useEffect(() => {
		checkProps(
			SPINNER,
			{
				containerClassName,
				containerStyle,
				isInline,
				isInput,
			},
			componentDoc
		);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []); // Only run on mount

	const mergedAssistiveText = {
		...defaultAssistiveText,
		...assistiveText,
	}.label;

	const spinnerClassName = classNames(
		'slds-spinner',
		{
			'slds-spinner_inline': placement === 'inline',
			'slds-input__spinner': placement === 'input',
			'slds-spinner_brand': variant === 'brand',
			'slds-spinner_inverse': variant === 'inverse',
			'slds-spinner_delayed': isDelayed,
			[`slds-spinner_${size}`]: size,
		},
		classNameSpinner,
		hasContainer ? undefined : className
	);

	const spinner = (
		<div
			aria-hidden="false"
			className={spinnerClassName}
			id={id}
			ref={hasContainer ? undefined : ref}
			role="status"
			style={hasContainer ? undefined : style}
		>
			{mergedAssistiveText && (
				<span className="slds-assistive-text">{mergedAssistiveText}</span>
			)}
			<div className="slds-spinner__dot-a" />
			<div className="slds-spinner__dot-b" />
		</div>
	);

	if (hasContainer) {
		return (
			<div
				className={classNames(className, 'slds-spinner_container')}
				ref={ref}
				style={style}
			>
				{spinner}
			</div>
		);
	}

	return spinner;
});

Spinner.displayName = SPINNER;

export default Spinner;
