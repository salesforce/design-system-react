/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// # Dropdown Trigger Component (Simple Button Flavor) --- SLDS for React

import React, { forwardRef, type ReactElement, type ReactNode } from 'react';
import classnames from 'classnames';

import Button, { type ButtonAssistiveText, type ButtonProps } from '../button';
import { MENU_DROPDOWN_TRIGGER } from '../../utilities/constants';
import isElementOfType from '../../utilities/is-element-of-type';
import mergeProps, { renderTrigger } from '../../utilities/merge-props';
import type { TriggerRender } from '../../types/common';

/**
 * Props MenuDropdown passes to a `trigger` that isn't a `Button`. The trigger `div` handles
 * clicks, focus, keys and hover, so the trigger only needs to be focusable and take `ref`.
 */
export interface MenuDropdownTriggerProps {
	/** Whether the menu is open. */
	'aria-expanded'?: boolean;
	/** Always `true`: the trigger opens a menu. */
	'aria-haspopup': true;
	/** Includes the class MenuDropdown uses to ignore clicks on the trigger when closing */
	className?: string;
	/** MenuDropdown's `disabled`. */
	disabled?: boolean;
	/** Callback ref for the trigger's focusable element. MenuDropdown uses it for focus and positioning. */
	ref: (element: HTMLElement | null) => void;
	/** MenuDropdown's `tabIndex`. */
	tabIndex?: number;
}

/**
 * Props MenuDropdown passes to its default trigger that aren't part of the public type.
 */
export interface MenuDropdownButtonTriggerInjectedProps {
	/** MenuDropdown's `trigger` */
	trigger?: TriggerRender<MenuDropdownTriggerProps>;
}

/**
 * Assistive text of the default trigger. MenuDropdown passes its own
 * `assistiveText`, and the trigger passes it to its `Button`.
 */
export type MenuDropdownButtonTriggerAssistiveText = ButtonAssistiveText;

/** @deprecated Use `MenuDropdownButtonTriggerInjectedProps`. 11.0.0 removes `ButtonTriggerInjectedProps`. */
export type ButtonTriggerInjectedProps = MenuDropdownButtonTriggerInjectedProps;

export interface MenuDropdownButtonTriggerProps {
	/** Text that is visually hidden but read aloud by screenreaders */
	assistiveText?: MenuDropdownButtonTriggerAssistiveText;
	/** A `Button` element whose props override the ones MenuDropdown passes */
	children?: ReactElement<ButtonProps>;
	/** CSS classes to be added to triggering button */
	className?: string | string[] | Record<string, boolean>;
	/** A unique ID for accessibility support */
	id?: string;
	/** Informs the trigger on the open/close state of the dropdown menu */
	isOpen?: boolean;
	/** The dropdown menu to render */
	menu?: ReactNode;
	/** Called when the trigger button loses focus */
	onBlur?: React.FocusEventHandler<HTMLDivElement>;
	/** Triggered when the trigger button is clicked */
	onClick?: React.MouseEventHandler<HTMLDivElement>;
	/** Called when the trigger button gains focus */
	onFocus?: React.FocusEventHandler<HTMLDivElement>;
	/** Called when a key is pressed */
	onKeyDown?: React.KeyboardEventHandler<HTMLDivElement>;
	/** Called when mouse clicks down on the trigger button */
	onMouseDown?: React.MouseEventHandler<HTMLDivElement>;
	/** Called when mouse hovers over the trigger button */
	onMouseEnter?: React.MouseEventHandler<HTMLDivElement>;
	/** Called when mouse hover leaves the trigger button */
	onMouseLeave?: React.MouseEventHandler<HTMLDivElement>;
	/** Determines if mouse hover or click opens the dropdown menu */
	openOn?: 'hover' | 'click' | 'hybrid';
	/** The ref of the actual triggering button */
	triggerRef?: (element: HTMLButtonElement | null) => void;
	/** CSS classes to be added to wrapping trigger div */
	triggerClassName?: string | string[] | Record<string, boolean>;
	/** Icon category passed from MenuDropdown */
	iconCategory?: 'action' | 'custom' | 'doctype' | 'standard' | 'utility';
	/** Icon name passed from MenuDropdown */
	iconName?: string;
	/** Icon position passed from MenuDropdown */
	iconPosition?: 'left' | 'right';
	/** Icon size passed from MenuDropdown */
	iconSize?: 'xx-small' | 'x-small' | 'small' | 'medium' | 'large';
	/** Icon variant passed from MenuDropdown */
	iconVariant?: 'bare' | 'container' | 'border' | 'border-filled' | 'more';
	/** Button variant passed from MenuDropdown */
	variant?: 'base' | 'neutral' | 'brand' | 'destructive' | 'icon';
	/** Whether to show hint styling */
	hint?: boolean;
	/** Whether the button is inverse */
	inverse?: boolean;
	/** Button label */
	label?: string | ReactNode;
	/** Disabled state */
	disabled?: boolean;
	/** Tab index */
	tabIndex?: number;
	/** Button style */
	style?: React.CSSProperties;
}

/** @deprecated Use `MenuDropdownButtonTriggerProps`. 11.0.0 removes `ButtonTriggerProps`. */
export type ButtonTriggerProps = MenuDropdownButtonTriggerProps;

/**
 * The Dropdown Button Trigger renders the default trigger button for the dropdown menu.
 * If this component has a `Button` child, the child's props override the ones MenuDropdown passes.
 * Passing this component (or a custom trigger with its `displayName`) as a child of MenuDropdown
 * is deprecated: pass the `Button` or other element as MenuDropdown's `trigger` instead.
 */
const ButtonTrigger = forwardRef<
	HTMLDivElement,
	MenuDropdownButtonTriggerProps & MenuDropdownButtonTriggerInjectedProps
>((props, ref) => {
	const {
		assistiveText,
		children,
		className,
		disabled,
		hint,
		iconCategory,
		iconName,
		iconPosition,
		iconSize,
		iconVariant,
		id,
		inverse,
		isOpen,
		label,
		onBlur,
		menu,
		onClick,
		onFocus,
		onKeyDown,
		onMouseDown,
		onMouseEnter,
		onMouseLeave,
		openOn: openOnProp,
		style,
		tabIndex,
		trigger,
		triggerRef,
		triggerClassName,
		variant,
	} = props;

	const openOn = openOnProp === 'hover' ? 'click' : openOnProp;

	// The `trigger` element, or (deprecated) the Button child of this component. A render
	// function is not a Button: the custom trigger branch below renders it.
	let buttonElement: ReactNode;
	if (trigger === undefined) {
		buttonElement = React.Children.toArray(children).find((child) =>
			isElementOfType<ButtonProps>(child, Button)
		);
	} else if (typeof trigger !== 'function') {
		buttonElement = trigger;
	}

	const buttonDefaults: Record<string, unknown> = {
		assistiveText,
		className,
		disabled,
		hint,
		iconCategory,
		iconName,
		iconPosition,
		iconSize,
		iconVariant,
		inverse,
		label,
		style,
		tabIndex,
		variant,
		'aria-expanded': isOpen,
		'aria-haspopup': true,
	};

	let renderedTrigger: ReactNode;
	if (
		trigger !== undefined &&
		(typeof trigger === 'function' || !isElementOfType(trigger, Button))
	) {
		renderedTrigger = renderTrigger(trigger, {
			'aria-expanded': isOpen,
			'aria-haspopup': true,
			className: classnames(className) || undefined,
			disabled,
			// eslint-disable-next-line @typescript-eslint/consistent-type-assertions -- existing bug: a custom trigger passes its own element (not always a button) to `triggerRef`, but the public `triggerRef` and MenuDropdown `onRequestFocus` types take an HTMLButtonElement; widening them is a breaking change
			ref: triggerRef as (element: HTMLElement | null) => void,
			tabIndex,
		});
	} else {
		// The Button's own props override MenuDropdown's
		const childProps: ButtonProps = isElementOfType<ButtonProps>(
			buttonElement,
			Button
		)
			? buttonElement.props
			: {};
		// A labelled Button keeps its label. Otherwise the Dropdown's
		// `assistiveText.icon` makes Button render icon-only.
		const buttonProps =
			childProps.label && childProps.assistiveText === undefined
				? { assistiveText: { icon: '' }, ...childProps }
				: childProps;
		const consumerButtonRef = buttonProps.buttonRef;
		renderedTrigger = (
			<Button
				{...mergeProps(buttonDefaults, buttonProps)}
				buttonRef={
					consumerButtonRef
						? (element: HTMLButtonElement | null) => {
								consumerButtonRef(element);
								triggerRef?.(element);
							}
						: triggerRef
				}
			/>
		);
	}

	return (
		// eslint-disable-next-line jsx-a11y/no-static-element-interactions -- wrapper delegates events from the focusable trigger it contains
		<div
			ref={ref}
			className={classnames(
				`slds-dropdown-trigger slds-dropdown-trigger_${openOn}`,
				{
					'slds-is-open': isOpen,
				},
				triggerClassName
			)}
			id={id}
			onBlur={onBlur}
			onClick={onClick}
			onKeyDown={onKeyDown}
			onFocus={onFocus}
			onMouseDown={onMouseDown}
			onMouseEnter={onMouseEnter}
			onMouseLeave={onMouseLeave}
		>
			{renderedTrigger}
			{menu}
		</div>
	);
});

ButtonTrigger.displayName = MENU_DROPDOWN_TRIGGER;

// The public type hides the props that `MenuDropdown` injects
const PublicButtonTrigger: React.ForwardRefExoticComponent<
	MenuDropdownButtonTriggerProps & React.RefAttributes<HTMLDivElement>
> = ButtonTrigger;

export default PublicButtonTrigger;
