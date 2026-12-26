/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import React, { useEffect, type CSSProperties, type SVGProps } from 'react';
import classNames from '../../utilities/class-names';
import UtilityIcon from '../utilities/utility-icon/index';
import { ICON } from '../../utilities/constants';
import checkProps from './check-props';
import componentDoc from './component.json';
import type { IconCategory } from '../../types/common';

/**
 * Icon color variant types
 */
export type { IconCategory };

/**
 * Shape of inline SVG icon data passed to the `icon` prop
 */
export interface IconInlineData {
	viewBox?: string;
	path?: Record<string, string> | Array<Record<string, string>>;
	g?: Record<string, unknown> | Array<Record<string, unknown>>;
	circle?: Record<string, string> | Array<Record<string, string>>;
	ellipse?: Record<string, string> | Array<Record<string, string>>;
	[key: string]: unknown;
}

/** @deprecated Use `IconInlineData`. 11.0.0 removes `InlineIconData`. */
export type InlineIconData = IconInlineData;

/**
 * Props of the `svg` that `Icon`, `InputIcon` and `ButtonIcon` render.
 */
export interface IconSvgProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
	/** Assistive text for accessibility (not used directly, passed through) */
	assistiveText?: Record<string, string>;
	/** Icon category */
	category?: IconCategory;
	/** Custom SVG icon data */
	icon?: IconInlineData;
	/** Name of the icon */
	name?: string;
	/** Direct path to the icon sprite */
	path?: string;
	/** Text direction for RTL support */
	direction?: string;
	/** CSS class name */
	className?: string;
	/** Inline styles */
	style?: CSSProperties;
}

/** @deprecated Use `IconSvgProps`. 11.0.0 removes `UtilityIconProps`. */
export type UtilityIconProps = IconSvgProps;

export type IconColorVariant =
	'base' | 'default' | 'error' | 'light' | 'warning' | 'success';

/**
 * Icon size types
 */
export type IconSize = 'xx-small' | 'x-small' | 'small' | 'medium' | 'large';

/**
 * Props for the Icon component
 */
export interface IconProps {
	/** Assistive text for accessibility */
	assistiveText?: {
		/** Visually hidden label read in place of the icon. Leave unset for a decorative icon. */
		label?: string;
	};
	/** Icon category from SLDS */
	category?: IconCategory;
	/** CSS classes for the SVG element */
	className?: string | string[] | Record<string, boolean>;
	/** Icon color variant */
	colorVariant?: IconColorVariant;
	/** CSS classes for the container span */
	containerClassName?: string | string[] | Record<string, boolean>;
	/** Styles for the container span */
	containerStyle?: CSSProperties;
	/** Custom SVG icon data */
	icon?: IconInlineData;
	/** Invert colors for dark backgrounds */
	inverse?: boolean;
	/** Name of the icon */
	name?: string;
	/** Direct path to the icon sprite */
	path?: string;
	/** Size of the icon */
	size?: IconSize;
	/** Custom styles for the SVG */
	style?: CSSProperties;
	/** HTML title attribute for the container */
	title?: string;
}

/**
 * Props removed from the public API. Still destructured so they are ignored,
 * and reported by `checkProps`.
 */
interface IconRemovedProps {
	productTheme?: unknown;
}

const defaultProps: Required<
	Pick<IconProps, 'assistiveText' | 'category' | 'colorVariant' | 'size'>
> = {
	assistiveText: {},
	category: 'standard',
	colorVariant: 'default',
	size: 'medium',
};

/**
 * The Icon component is the Lightning Design System Icon component and should be used for naked icons.
 * For icons that are buttons, use the Button component with `variant='icon'`.
 */
const Icon = (props: IconProps): React.ReactElement => {
	const {
		category = defaultProps.category,
		className,
		colorVariant = defaultProps.colorVariant,
		containerClassName,
		containerStyle,
		icon,
		inverse,
		name,
		path,
		size = defaultProps.size,
		title,
		// Removed in 11.0.0. Ignored, and reported by `checkProps`.
		productTheme,
		assistiveText = defaultProps.assistiveText,
		style,
	}: IconProps & IconRemovedProps = props;

	useEffect(() => {
		checkProps(ICON, { assistiveText, productTheme }, componentDoc);
	}, [assistiveText, productTheme]);

	// A string `assistiveText` was removed in v11; it is ignored and warns.
	const mergedAssistiveText =
		typeof assistiveText === 'object'
			? (assistiveText?.label ?? defaultProps.assistiveText.label)
			: undefined;

	const kebabCaseName = name ? name.replace(/_/g, '-') : '';

	const containerClasses = classNames(
		{
			'slds-icon_container': category !== 'utility',
			'slds-icon_container_circle': category === 'action',
			[`slds-icon-${category}-${kebabCaseName}`]:
				category !== 'utility' && category !== 'doctype' && !path,
		},
		containerClassName as string
	);

	return (
		<span className={containerClasses} style={containerStyle} title={title}>
			<UtilityIcon
				aria-hidden={true}
				category={category}
				className={
					classNames(className, 'slds-icon', {
						'slds-icon_xx-small': size === 'xx-small',
						'slds-icon_x-small': size === 'x-small',
						'slds-icon_small': size === 'small',
						// medium intentionally not present
						'slds-icon_large': size === 'large',
						// Color logic for utility vs other categories
						'slds-icon-text-default':
							colorVariant === 'default' && category === 'utility'
								? !inverse
								: inverse,
						'slds-icon-text-success': colorVariant === 'success',
						'slds-icon-text-warning': colorVariant === 'warning',
						'slds-icon-text-error': colorVariant === 'error',
						'slds-icon-text-light': colorVariant === 'light',
					}) as string
				}
				icon={icon}
				name={name}
				path={path}
				style={style}
			/>
			{mergedAssistiveText ? (
				<span className="slds-assistive-text">{mergedAssistiveText}</span>
			) : null}
		</span>
	);
};

Icon.displayName = ICON;

export default Icon;
