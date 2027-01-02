/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// ### React
import React, {
	type ButtonHTMLAttributes,
	type CSSProperties,
	type MouseEvent,
	type SVGProps,
} from 'react';

// ### classNames
// [github.com/JedWatson/classnames](https://github.com/JedWatson/classnames)
// A simple javascript utility for conditionally joining classNames together.
import classNames from 'classnames';

// ## Children
import UtilityIcon from '../../utilities/private/utility-icon';
import Button from '../../button';
import type { IconCategory } from '../../../types/common';
import type { IconInlineData } from '../index';
import type { Direction } from '../../utilities/UNSAFE_direction';

// ## Constants
import { ICON_INPUT } from '../../../utilities/constants';

interface InputIconBaseProps {
	/**
	 * Icon category from [lightningdesignsystem.com/icons/](https://www.lightningdesignsystem.com/icons/)
	 */
	category?: IconCategory;
	/**
	 * This is only needed if an input contains two icons, the Input component handles this prop for you.
	 */
	iconPosition?: 'left' | 'right';
	/**
	 * Name of the icon. Visit <a href='http://www.lightningdesignsystem.com/resources/icons'>Lightning Design System Icons</a> to reference icon names.
	 */
	name?: string;
	/**
	 * Path to the icon. This will override any global icon settings.
	 */
	path?: string;
	/**
	 * Changes styles of the InputIcon.
	 */
	variant?: 'base' | 'combobox';
}

/** A clickable icon, rendered as an icon `Button`. */
export interface InputIconClickableProps
	extends
		InputIconBaseProps,
		Omit<
			ButtonHTMLAttributes<HTMLButtonElement>,
			'children' | 'className' | 'onClick' | 'style' | 'title' | 'type'
		> {
	/** Assistive text for the icon button */
	assistiveText: {
		/** Label of the icon button. */
		icon: string;
	};
	/** This event fires when the icon is clicked. */
	onClick: (event: MouseEvent<HTMLButtonElement>) => void;
	/** Receives the button node */
	buttonRef?: (node: HTMLButtonElement | null) => void;
	/** The button's `type`. */
	type?: 'button' | 'submit' | 'reset';
}

/** A decorative icon, rendered as a `UtilityIcon`. */
export interface InputIconDecorativeProps
	extends
		InputIconBaseProps,
		// `ref` would reach the icon component, not the `svg`
		Omit<SVGProps<SVGSVGElement>, 'name' | 'path' | 'onClick' | 'ref'> {
	/** Passed through to the icon; not rendered. */
	assistiveText?: Record<string, string>;
	/** Inline SVG data to render in place of the sprite icon `name`. */
	icon?: IconInlineData;
	/** Text direction. `UNSAFE_DirectionSettings` sets it. */
	direction?: Direction;
	/** CSS class names added to the `svg`. */
	className?: string;
	/** Inline styles added to the `svg`. */
	style?: CSSProperties;
	/** Unset for a decorative icon; pass `onClick` for a button. */
	onClick?: undefined;
	/** Tooltip text */
	title?: string;
}

/** Props for InputIcon: `onClick` selects between a button and a decorative icon. */
export type InputIconProps = InputIconClickableProps | InputIconDecorativeProps;

/**
 * A wrapper for icons that will be rendered inside of an Input
 *
 * If `onClick` is provided, the icon renders as an icon `Button`, and the other props pass to the `button`.
 * If not, the icon is decorative: it renders as an `svg`, and the other props pass to the `svg`.
 */
const InputIcon = (props: InputIconProps): React.ReactElement => {
	if (typeof props.onClick === 'function') {
		const {
			category = 'utility',
			iconPosition,
			name,
			path,
			onClick,
			variant: _variant,
			...rest
		} = props;
		return (
			<Button
				className={classNames('slds-input__icon', {
					[`slds-input__icon_${iconPosition}`]: iconPosition,
				})}
				iconCategory={category}
				iconName={name}
				iconPath={path}
				onClick={onClick}
				variant="icon"
				{...rest}
			/>
		);
	}

	const {
		category = 'utility',
		variant = 'base',
		iconPosition,
		name,
		path,
		onClick: _onClick,
		...rest
	} = props;
	// SLDS 1 let clicks pass through a decorative icon to the input with
	// `.slds-input-has-icon .slds-input__icon:not(button)`; SLDS 2 dropped it.
	const passThroughStyle = {
		pointerEvents: 'none' as const,
		...rest.style,
	};

	const variants: Record<'combobox' | 'base', React.ReactElement> = {
		combobox: (
			<span
				className="slds-icon_container slds-input__icon slds-input__icon_right"
				style={{ pointerEvents: 'none' }}
			>
				<UtilityIcon
					aria-hidden
					category={category}
					className={classNames(
						'slds-icon slds-icon_x-small slds-icon-text-default'
					)}
					name={name}
					path={path}
					{...rest}
				/>
			</span>
		),
		base: (
			<UtilityIcon
				aria-hidden
				category={category}
				className={classNames('slds-input__icon slds-icon-text-default', {
					[`slds-input__icon_${iconPosition}`]: iconPosition,
				})}
				name={name}
				path={path}
				{...rest}
				style={passThroughStyle}
			/>
		),
	};

	return variants[variant];
};

InputIcon.displayName = ICON_INPUT;

export default InputIcon;
