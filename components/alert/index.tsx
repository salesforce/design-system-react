/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import React, {
	useState,
	useRef,
	useEffect,
	useCallback,
	type ReactElement,
	type ReactNode,
	type CSSProperties,
} from 'react';
import classNames from '../../utilities/class-names';
import Button from '../button';
import Icon, { type IconProps } from '../icon';
import { ALERT } from '../../utilities/constants';
import DOMElementFocus from '../../utilities/dom-element-focus';
import EventUtil from '../../utilities/event';
import type { ClassNameValue } from '../../types/common';

/**
 * Alert variant types
 */
export type AlertVariant = 'error' | 'info' | 'offline' | 'warning';

/**
 * Assistive text for Alert
 */
export interface AlertAssistiveText {
	/** Close button assistive text */
	closeButton?: string;
}

/**
 * Labels for Alert
 */
export interface AlertLabels {
	/** Main heading content */
	heading?: ReactNode;
	/** Link text in heading */
	headingLink?: ReactNode;
}

/**
 * Props for the Alert component
 */
export interface AlertProps {
	/** Assistive text for accessibility */
	assistiveText?: AlertAssistiveText;
	/** CSS classes for the alert container */
	className?: ClassNameValue;
	/** Show close button */
	dismissible?: boolean;
	/**
	 * `Icon` shown before the message (defaults to variant-specific icon). Its `size` and
	 * `inverse` default to 'x-small' and `true`; its `containerClassName` is added to the spacing classes.
	 */
	icon?: ReactElement<IconProps>;
	/** Text labels */
	labels?: AlertLabels;
	/** Callback when heading link is clicked */
	onClickHeadingLink?: (event: React.MouseEvent) => void;
	/** Callback when close button is clicked */
	onRequestClose?: (event: React.MouseEvent) => void;
	/** Custom styles */
	style?: CSSProperties;
	/** Alert type/severity (default `info`) */
	variant?: AlertVariant;
}

const defaultAssistiveText: AlertAssistiveText = {
	closeButton: 'Close',
};

const defaultLabels: AlertLabels = {};

const assistiveTextVariant: Record<AlertVariant, string> = {
	info: 'info',
	warning: 'warning',
	error: 'error',
	offline: 'offline',
};

const defaultIcons: Record<AlertVariant, ReactNode> = {
	info: <Icon category="utility" name="info" />,
	offline: <Icon category="utility" name="offline" />,
	warning: <Icon category="utility" name="warning" />,
	error: <Icon category="utility" name="error" />,
};

/**
 * Alert banners communicate a state that affects the entire system, not just a feature or page.
 * It persists over a session and appears without the user initiating the action.
 */
const Alert = ({
	assistiveText: propAssistiveText,
	className,
	dismissible,
	icon: propIcon,
	labels: propLabels,
	onClickHeadingLink,
	onRequestClose,
	style,
	variant = 'info',
}: AlertProps): React.ReactElement => {
	const [isInitialRender, setIsInitialRender] = useState(true);
	const closeButtonRef = useRef<HTMLButtonElement | null>(null);
	const hasStoredFocusRef = useRef(false);

	const assistiveText = { ...defaultAssistiveText, ...propAssistiveText };
	const labels = { ...defaultLabels, ...propLabels };

	// Restore focus on unmount, but only if this Alert stored it. The stored
	// element is shared with other components (Popover, Toast), so restoring
	// unconditionally would take focus they stored.
	useEffect(() => {
		return () => {
			if (hasStoredFocusRef.current) {
				DOMElementFocus.returnFocusToStoredElement();
			}
		};
	}, []);

	const saveButtonRef = useCallback(
		(component: HTMLButtonElement | null) => {
			closeButtonRef.current = component;
			if (isInitialRender && component) {
				DOMElementFocus.storeActiveElement();
				hasStoredFocusRef.current = true;
				component.focus();
				setIsInitialRender(false);
			}
		},
		[isInitialRender]
	);

	// Get the icon to display
	const icon = propIcon || defaultIcons[variant];

	const clonedIcon = React.isValidElement<IconProps>(icon)
		? React.cloneElement(icon, {
				containerClassName: classNames(
					'slds-m-right_x-small',
					icon.props.containerClassName
				),
				inverse: icon.props.inverse ?? true,
				size: icon.props.size ?? 'x-small',
			})
		: icon;

	return (
		<div
			className={classNames(
				'slds-notify slds-notify_alert',
				{
					'slds-alert_warning': variant === 'warning',
					'slds-alert_error': variant === 'error',
					'slds-alert_offline': variant === 'offline',
				},
				className
			)}
			role="alert"
			style={style}
		>
			<span className="slds-assistive-text">
				{assistiveTextVariant[variant]}
			</span>
			{clonedIcon}
			<h2>
				{labels.heading}{' '}
				{labels.headingLink && (
					// eslint-disable-next-line jsx-a11y/anchor-is-valid -- SLDS alert markup uses an anchor for the heading link
					<a onClick={EventUtil.trappedHandler(onClickHeadingLink)} href="#">
						{labels.headingLink}
					</a>
				)}
			</h2>
			{dismissible && (
				<Button
					assistiveText={{ icon: assistiveText.closeButton }}
					buttonRef={saveButtonRef}
					className="slds-notify__close"
					iconCategory="utility"
					iconName="close"
					iconSize="medium"
					inverse
					onClick={onRequestClose}
					// JavaScript callers can still pass a node. Leave the title out
					// for it, so the button does not get "[object Object]".
					title={
						typeof assistiveText.closeButton === 'string'
							? assistiveText.closeButton
							: undefined
					}
					variant="icon"
				/>
			)}
		</div>
	);
};

Alert.displayName = ALERT;

export default Alert;
