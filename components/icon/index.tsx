/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import React, { useEffect, type CSSProperties, type SVGProps } from 'react';
import classNames from '../../utilities/class-names';
import UtilityIcon from '../utilities/private/utility-icon/index';
import IconBackgrounds from '../../utilities/product-tokens/icon-backgrounds';
import { ICON } from '../../utilities/constants';
import checkProps from './check-props';
import componentDoc from './component.json';
import type { IconCategory } from '../../types/common';
import type { Direction } from '../utilities/UNSAFE_direction';

/**
 * Icon color variant types
 */
export type { IconCategory };

/**
 * Attributes of one SVG shape element, such as `{ d: 'M0 0h52v52H0z' }` for a
 * `path`. The icon spreads them on the element.
 */
export type IconInlineShape = Record<string, unknown>;

/**
 * Inline SVG data for the `icon` prop. Each shape key holds one attribute
 * object or an array of them, and `g` holds nested groups. The icon renders
 * only these keys.
 */
export type IconInlineData = {
	/** The `viewBox` of the root `svg` */
	viewBox?: string;
	/** Attributes of each `path` */
	path?: IconInlineShape | IconInlineShape[];
	/** Attributes of each `circle` */
	circle?: IconInlineShape | IconInlineShape[];
	/** Attributes of each `ellipse` */
	ellipse?: IconInlineShape | IconInlineShape[];
	/** Nested groups. Each one renders as a `g` with its own shapes. */
	g?: IconInlineData | IconInlineData[];
};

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
	direction?: Direction;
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
 * Product theme types for icon backgrounds
 * @deprecated Removed before 11.0.0. Set the background color with `style` or `className`.
 */
export type ProductTheme =
	| 'global-setup'
	| 'service-cloud'
	| 'industry-cloud'
	| 'sales-cloud'
	| 'commerce-cloud'
	| 'community-cloud'
	| 'marketing-cloud'
	| 'quip';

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
	/**
	 * Background theme color (only for standard category)
	 * @deprecated Removed before 11.0.0. These legacy product brand colors aren't
	 * SLDS 2 theme values; set the background color yourself with `style` or
	 * `className`, for example `style={{ backgroundColor: '#00857d' }}`.
	 */
	productTheme?: ProductTheme;
	/** Size of the icon */
	size?: IconSize;
	/** Custom styles for the SVG */
	style?: CSSProperties;
	/** HTML title attribute for the container */
	title?: string;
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
const Icon = ({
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
	productTheme,
	assistiveText = defaultProps.assistiveText,
	style,
}: IconProps): React.ReactElement => {
	let styleOverride = style;
	// eslint-disable-next-line local/no-deprecated -- honors the deprecated `productTheme` prop until it is removed
	const productBackground = productTheme && IconBackgrounds[productTheme];
	if (productBackground) {
		styleOverride = {
			backgroundColor: productBackground,
			...style,
		};
	}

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
				style={styleOverride}
			/>
			{mergedAssistiveText ? (
				<span className="slds-assistive-text">{mergedAssistiveText}</span>
			) : null}
		</span>
	);
};

Icon.displayName = ICON;

export default Icon;
