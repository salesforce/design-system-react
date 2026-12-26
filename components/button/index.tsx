/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// Implements the [Button design pattern](https://lightningdesignsystem.com/components/buttons/) in React.

import React, {
	useEffect,
	useRef,
	forwardRef,
	type MouseEvent,
	type FocusEvent,
	type KeyboardEvent,
	type CSSProperties,
	type ReactNode,
	type ForwardedRef,
	type ButtonHTMLAttributes,
} from 'react';
import classNames from 'classnames';
// These imports use the old JSX files for now until they're converted
import ButtonIcon from '../icon/button-icon/index.jsx';
import getAriaProps from '../../utilities/get-aria-props';
import getDataProps from '../../utilities/get-data-props';
import getFormProps from '../../utilities/get-form-props';
import { BUTTON } from '../../utilities/constants';
import { checkRemovedProps } from './check-props';
import componentDoc from './component.json';
import type { IconCategory } from '../../types/common';

/**
 * Button variant types
 */
export type ButtonVariant =
	| 'base'
	| 'link'
	| 'neutral'
	| 'brand'
	| 'outline-brand'
	| 'destructive'
	| 'success'
	| 'text-destructive'
	| 'icon';

/**
 * Button icon variant types
 */
export type ButtonIconVariant =
	| 'bare'
	| 'container'
	| 'border'
	| 'border-filled'
	| 'brand'
	| 'more'
	| 'global-header';

/**
 * Button icon size types
 */
export type ButtonIconSize =
	'xx-small' | 'x-small' | 'small' | 'medium' | 'large';

/**
 * Button type attribute
 */
export type ButtonType = 'button' | 'submit' | 'reset';

/**
 * Icon position relative to label
 */
export type ButtonIconPosition = 'left' | 'right';

/** @deprecated Use `ButtonIconPosition`. 11.0.0 removes `IconPosition`. */
export type IconPosition = ButtonIconPosition;

/**
 * Assistive text for button
 */
export interface ButtonAssistiveText {
	/** Visually hidden label of an icon-only button. Required when there is no `label`. */
	icon?: string;
}

/**
 * Props shared by every Button variant. Other `<button>` attributes (`name`,
 * `value`, `role`, `autoFocus`, ...) pass through to the element.
 */
export interface ButtonBaseProps extends Omit<
	ButtonHTMLAttributes<HTMLButtonElement>,
	'children' | 'className' | 'onClick' | 'style' | 'tabIndex' | 'title' | 'type'
> {
	/** Assistive text for accessibility */
	assistiveText?: ButtonAssistiveText;
	/** Callback for DOM reference */
	buttonRef?: (ref: HTMLButtonElement | null) => void;
	/** Additional CSS classes */
	className?: string | string[] | Record<string, boolean>;
	/** Child elements */
	children?: ReactNode;
	/** Disabled state */
	disabled?: boolean;
	/** Hint styling for icon buttons */
	hint?: boolean;
	/** Icon category */
	iconCategory?: IconCategory;
	/** CSS classes for icon */
	iconClassName?: string | string[] | Record<string, boolean>;
	/** Icon name */
	iconName?: string;
	/** Direct path to icon sprite */
	iconPath?: string;
	/** Icon position */
	iconPosition?: ButtonIconPosition;
	/** Unique identifier */
	id?: string;
	/** Inverse colors for dark backgrounds */
	inverse?: boolean;
	/** Visible button label */
	label?: ReactNode;
	/** Blur event handler */
	onBlur?: (event: FocusEvent<HTMLButtonElement>) => void;
	/** Click event handler */
	onClick?: (
		event: MouseEvent<HTMLButtonElement>,
		data?: { id?: string }
	) => void;
	/** Focus event handler */
	onFocus?: (event: FocusEvent<HTMLButtonElement>) => void;
	/** Key down event handler */
	onKeyDown?: (event: KeyboardEvent<HTMLButtonElement>) => void;
	/**
	 * @deprecated `keypress` is a deprecated DOM event. Use `onKeyDown` and read
	 * `event.key` instead. Works only in the 11.0.0 release candidates, and warns.
	 */
	onKeyPress?: (event: KeyboardEvent<HTMLButtonElement>) => void;
	/** Key up event handler */
	onKeyUp?: (event: KeyboardEvent<HTMLButtonElement>) => void;
	/** Mouse down event handler */
	onMouseDown?: (event: MouseEvent<HTMLButtonElement>) => void;
	/** Mouse enter event handler */
	onMouseEnter?: (event: MouseEvent<HTMLButtonElement>) => void;
	/** Mouse leave event handler */
	onMouseLeave?: (event: MouseEvent<HTMLButtonElement>) => void;
	/** Mouse up event handler */
	onMouseUp?: (event: MouseEvent<HTMLButtonElement>) => void;
	/**
	 * @deprecated Focus the button through `ref` or `buttonRef` instead. Called with the
	 * `<button>` when `requestFocus` is set. Works only in the 11.0.0 release candidates, and warns.
	 */
	onRequestFocus?: (element: HTMLButtonElement) => void;
	/**
	 * @deprecated Focus the button through `ref` or `buttonRef` instead. Works only in the 11.0.0 release candidates, and warns.
	 */
	requestFocus?: boolean;
	/** Stretches the button to the full width of its container (`slds-button_stretch`) */
	responsive?: boolean;
	/** Custom inline styles */
	style?: CSSProperties;
	/** Tab index */
	tabIndex?: number;
	/** HTML title attribute */
	title?: string;
	/**
	 * Button type attribute. Defaults to `submit` when `formAction` is set, since browsers
	 * ignore `formAction` on other types, and to `button` otherwise.
	 */
	type?: ButtonType;
}

/**
 * Icon sizing and styling props, shared by the icon-capable variants.
 */
interface ButtonIconProps {
	/**
	 * Icon size. With `iconVariant`, sizes the button container (`slds-button_icon-*`); otherwise sizes the SVG (`slds-button__icon_*`).
	 * `xx-small` requires `iconVariant`, since SLDS only defines it for the button container (matches `lightning-button-icon`).
	 */
	iconSize?: ButtonIconSize;
	/**
	 * Icon variant. `global-header` renders the SLDS global header action button
	 * (`slds-global-actions__item-action`); place it inside a
	 * `slds-global-actions__item` in the global header markup.
	 */
	iconVariant?: ButtonIconVariant;
}

/**
 * `variant="icon"` is the icon button: it is the variant that takes `iconVariant`.
 * Other variants size the icon with `iconSize` only.
 */
export type ButtonProps = ButtonBaseProps &
	(
		| ({
				/** Button variant: an icon button. */
				variant: 'icon';
		  } & ButtonIconProps)
		| ({
				/** Button variant */
				variant?: Exclude<ButtonVariant, 'icon'>;
		  } & Pick<ButtonIconProps, 'iconSize'> & {
					/** Only for `variant="icon"`. */
					iconVariant?: undefined;
				})
	);

const defaultAssistiveText: ButtonAssistiveText = { icon: '' };

/**
 * The Button component is the Lightning Design System Button component.
 * Use for label buttons, icon buttons, or buttons with both labels and icons.
 *
 * Either a `label` or `assistiveText.icon` is required for accessibility.
 * For buttons that maintain selected/unselected states, use ButtonStateful.
 */
const Button = forwardRef<HTMLButtonElement, ButtonProps>(
	(props: ButtonProps, ref: ForwardedRef<HTMLButtonElement>) => {
		const {
			assistiveText = defaultAssistiveText,
			buttonRef,
			children,
			className,
			disabled = false,
			hint = false,
			iconCategory,
			iconClassName,
			iconName,
			iconPath,
			iconPosition,
			iconSize = 'medium',
			iconVariant,
			id,
			inverse,
			label,
			onBlur,
			onClick,
			onFocus,
			onKeyDown,
			onKeyPress,
			onKeyUp,
			onMouseDown,
			onMouseEnter,
			onMouseLeave,
			onMouseUp,
			onRequestFocus,
			requestFocus,
			responsive = false,
			style,
			tabIndex,
			title,
			// Removed in v11. Destructured so it never reaches the DOM;
			// `checkRemovedProps` warns about it.
			tooltip,
			// Injected by `ButtonGroup` into its last child for `MenuDropdown`; a
			// Button has no use for it, so keep it off the DOM.
			triggerClassName: _triggerClassName,
			type: propType,
			variant = 'neutral',
			...restProps
		} = props as ButtonProps & {
			tooltip?: ReactNode;
			triggerClassName?: unknown;
		};
		const type = propType ?? (props.formAction ? 'submit' : 'button');

		useEffect(() => {
			checkRemovedProps(
				BUTTON,
				{ onKeyPress, onRequestFocus, requestFocus, tooltip },
				componentDoc
			);
		}, [onKeyPress, onRequestFocus, requestFocus, tooltip]);

		const internalRef = useRef<HTMLButtonElement | null>(null);

		useEffect(() => {
			if (requestFocus && onRequestFocus && internalRef.current) {
				onRequestFocus(internalRef.current);
			}
		}, [requestFocus, onRequestFocus]);

		const getClassName = (): string => {
			const isIcon = variant === 'icon';
			let computedIconVariant = iconVariant;
			const iconMore = iconVariant === 'more';
			const iconBorder = iconVariant === 'border';
			const iconGlobalHeader = iconVariant === 'global-header';

			const showButtonVariant =
				(variant !== 'base' &&
					!iconVariant &&
					!inverse &&
					variant !== 'link') ||
				iconVariant === 'bare';
			const plainInverseBtn = inverse && !isIcon;
			const plainInverseIcon = inverse && isIcon && !iconMore && !iconBorder;
			const moreInverseIcon = inverse && iconMore;
			const borderInverseIcon = inverse && iconBorder;

			// Reset to container style for the actual button CSS
			if (iconVariant === 'global-header') {
				computedIconVariant = 'container';
			}

			return classNames(
				{
					'slds-button': variant !== 'link',
					[`slds-button_${variant}`]: showButtonVariant,
					'slds-button_inverse': plainInverseBtn,
					'slds-button_icon-inverse': plainInverseIcon || moreInverseIcon,
					'slds-button_icon-border-inverse': borderInverseIcon,
					[`slds-button_icon-${computedIconVariant}`]:
						computedIconVariant && !borderInverseIcon,
					'slds-global-actions__item-action': iconGlobalHeader,
					[`slds-button_icon-${iconSize}`]:
						iconVariant && iconSize !== 'medium',
					'slds-button_reset': variant === 'link',
					'slds-text-link': variant === 'link',
					'slds-button_stretch': responsive,
				},
				className as string
			);
		};

		const handleClick = (event: MouseEvent<HTMLButtonElement>): void => {
			if (onClick) {
				onClick(event, { id });
			}
		};

		const renderIcon = (name?: string): React.ReactElement => {
			// SLDS has no `slds-button__icon_xx-small`; xx-small only sizes the container.
			const computedIconSize =
				!iconSize || iconVariant || iconSize === 'xx-small'
					? undefined
					: iconSize;
			return (
				<ButtonIcon
					category={iconCategory || 'utility'}
					className={iconClassName as string}
					hint={hint}
					inverse={inverse}
					name={name}
					path={iconPath}
					position={iconPosition}
					size={computedIconSize}
				/>
			);
		};

		const renderLabel = (): ReactNode => {
			const iconOnly = iconName || iconPath;
			const assistiveTextIcon = {
				...defaultAssistiveText,
				...assistiveText,
			}.icon;

			return iconOnly && assistiveTextIcon ? (
				<span className="slds-assistive-text">{assistiveTextIcon}</span>
			) : (
				label
			);
		};

		const renderButton = (): React.ReactElement => {
			const ariaProps = getAriaProps(restProps);
			const dataProps = getDataProps(restProps);
			const formProps = getFormProps(restProps);

			return (
				<button
					className={getClassName()}
					disabled={disabled}
					id={id}
					onBlur={onBlur}
					onClick={handleClick}
					onFocus={onFocus}
					onKeyDown={onKeyDown}
					// eslint-disable-next-line local/no-deprecated -- forwards the deprecated `onKeyPress` prop until 11.0
					onKeyPress={onKeyPress}
					onKeyUp={onKeyUp}
					onMouseDown={onMouseDown}
					onMouseEnter={onMouseEnter}
					onMouseLeave={onMouseLeave}
					onMouseUp={onMouseUp}
					ref={(node) => {
						internalRef.current = node;
						if (typeof ref === 'function') {
							ref(node);
						} else if (ref) {
							ref.current = node;
						}
						if (buttonRef) {
							buttonRef(node);
						}
					}}
					tabIndex={
						typeof tabIndex === 'string' ? parseInt(tabIndex, 10) : tabIndex
					}
					title={title}
					type={type}
					style={style}
					{...restProps}
					{...ariaProps}
					{...dataProps}
					{...formProps}
				>
					{iconPosition === 'right' ? renderLabel() : null}
					{iconName || iconPath ? renderIcon(iconName) : null}
					{iconVariant === 'more' ? (
						<ButtonIcon
							category="utility"
							name="down"
							size="x-small"
							className={iconClassName as string}
						/>
					) : null}
					{iconPosition === 'left' || !iconPosition ? renderLabel() : null}
					{children}
				</button>
			);
		};

		return renderButton();
	}
);

Button.displayName = BUTTON;

export default Button;
