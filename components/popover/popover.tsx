/* eslint-disable max-lines */
/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import React, {
	forwardRef,
	useEffect,
	useRef,
	useCallback,
	useId,
	useContext,
	type ReactNode,
	type MouseEvent,
	type KeyboardEvent,
	type FocusEvent,
	type CSSProperties,
} from 'react';
import classNames from 'classnames';

import Button from '../button';
import MediaObject from '../media-object';
import Icon from '../icon';
import Dialog from '../utilities/private/dialog';
import { useClickOutside, useControllableState } from '../../utilities/hooks';
import keyboardNavigableDialog from '../../utilities/keyboard-navigable-dialog';
import KEYS from '../../utilities/key-code';
import { POPOVER } from '../../utilities/constants';
import { IconSettingsContext } from '../icon-settings';
import deprecatedProperty from '../../utilities/warning/deprecated-property';
import sunsetProperty from '../../utilities/warning/sunset-property';
import mergeProps from '../../utilities/merge-props';
import getComponentDocFn from '../../utilities/get-component-doc';
import componentDoc from './component.json';

const documentDefined = typeof document !== 'undefined';

// Shared overlay element for click-outside detection over iframes
const overlay = documentDefined
	? document.createElement('span')
	: ({ style: {} } as HTMLSpanElement);
if (documentDefined) {
	overlay.style.top = '0';
	overlay.style.left = '0';
	overlay.style.width = '100%';
	overlay.style.height = '100%';
	overlay.style.position = 'absolute';
}

// Track currently open popover for single-popover-at-a-time behavior
let currentOpenPopover: {
	handleClose: (
		event: PopoverRequestCloseEvent,
		data: PopoverRequestCloseData
	) => void;
	getId: () => string;
} | null = null;

/**
 * Popover alignment options
 */
export type PopoverAlign =
	| 'top'
	| 'top left'
	| 'top right'
	| 'right'
	| 'right top'
	| 'right bottom'
	| 'bottom'
	| 'bottom left'
	| 'bottom right'
	| 'left'
	| 'left top'
	| 'left bottom';

/**
 * Popover position options
 */
export type PopoverPosition =
	'absolute' | 'overflowBoundaryElement' | 'relative';

/**
 * Popover variant options
 */
export type PopoverVariant =
	| 'base'
	| 'error'
	| 'feature'
	| 'walkthrough'
	| 'walkthrough-action'
	| 'warning';

/**
 * Assistive text for Popover
 */
export interface PopoverAssistiveText {
	/** Label of the close button. Defaults to the English text `Close dialog`. */
	closeButton?: string;
}

/**
 * What caused `onRequestClose` to fire:
 * * `cancel`: the close button was clicked or Escape was pressed
 * * `clickOutside`: a click landed outside the popover
 * * `mouseLeave`: the mouse left the trigger/popover (`openOn` `hover`/`hybrid`) and `hoverCloseDelay` elapsed
 * * `newPopover`: another Popover opened (only one can be open at a time)
 * * `triggerClick`: the trigger was clicked while the popover was open
 */
export type PopoverRequestCloseTrigger =
	'cancel' | 'clickOutside' | 'mouseLeave' | 'newPopover' | 'triggerClick';

/**
 * Data passed to `onRequestClose`
 */
export interface PopoverRequestCloseData {
	/** What caused the close request */
	trigger: PopoverRequestCloseTrigger;
	/** HTML id of the popover being closed. Only present when `trigger` is `newPopover`. */
	id?: string;
}

/**
 * Event passed to `onRequestClose`: the React click or key event that asked
 * to close the popover, the native DOM `mousedown` or `touchstart` event for
 * `clickOutside`, or `undefined` when there is none (`mouseLeave` timer,
 * `newPopover`).
 */
export type PopoverRequestCloseEvent =
	MouseEvent | KeyboardEvent | globalThis.MouseEvent | TouchEvent | undefined;

/**
 * What caused `onRequestOpen` to fire:
 * * `focus`: the trigger received focus (`openOn` `hover`)
 * * `mouseEnter`: the mouse entered the trigger (`openOn` `hover`)
 * * `triggerClick`: the trigger was clicked while the popover was closed
 */
export type PopoverRequestOpenTrigger = 'focus' | 'mouseEnter' | 'triggerClick';

/**
 * Data passed to `onRequestOpen`
 */
export interface PopoverRequestOpenData {
	/** What caused the open request */
	trigger: PopoverRequestOpenTrigger;
}

/**
 * Data passed to `onOpen`
 */
export interface PopoverOpenData {
	/** The rendered popover dialog element */
	portal?: HTMLElement;
}

/**
 * Data passed to `onClose`
 */
export interface PopoverCloseData {
	/** `true` when the popover dialog is closing because it is being unmounted */
	componentWillUnmount: boolean;
}

/**
 * Props every Popover takes
 */
export interface PopoverBaseProps {
	/** Alignment relative to trigger */
	align?: PopoverAlign;
	/** Accessibility labels */
	assistiveText?: PopoverAssistiveText;
	/**
	 * The element the popover attaches to (the first child), and optional other children rendered
	 * beside it. The first child is the trigger: Popover adds `id`, `aria-haspopup`, `tabIndex` and
	 * its open handlers to it, unless `openOn` is `'none'`, which leaves it as it is.
	 */
	children: ReactNode;
	/** Popover body content */
	body: ReactNode;
	/** CSS classes for the `.slds-popover__body` element */
	classNameBody?: string | string[] | Record<string, boolean>;
	/** CSS classes for the `.slds-popover__footer` element */
	classNameFooter?: string | string[] | Record<string, boolean>;
	/** @deprecated Use `classNameFooter`. */
	footerClassName?: string | string[] | Record<string, boolean>;
	/**
	 * CSS classes for the root element: the `div` that wraps the trigger. To style the
	 * `.slds-popover` dialog (for example `slds-popover_large`), use `classNameDialog`.
	 */
	className?: string | string[] | Record<string, boolean>;
	/** CSS classes for the `.slds-popover` dialog element */
	classNameDialog?: string | string[] | Record<string, boolean>;
	/** @deprecated Use `classNameDialog`, which lands on the same element. */
	contentsClassName?: string | string[] | Record<string, boolean>;
	/** Disable the popover */
	disabled?: boolean;
	/** Footer content */
	footer?: ReactNode;
	/** @deprecated Use `styleFooter`. */
	footerStyle?: CSSProperties;
	/** Walkthrough footer actions */
	footerWalkthroughActions?: ReactNode | ReactNode[];
	/** Hide close button */
	hasNoCloseButton?: boolean;
	/** Hide nubbin/arrow */
	hasNoNubbin?: boolean;
	/** Prevent position flipping */
	hasStaticAlignment?: boolean;
	/** Remove trigger inline-block style */
	hasNoTriggerStyles?: boolean;
	/** HTML id */
	id?: string;
	/**
	 * Open state when the popover is controlled. When `isOpen` is set, the popover only opens and closes
	 * when this prop changes: handle `onRequestOpen` and `onRequestClose` to update it. Leave it
	 * `undefined` for an uncontrolled popover (see `defaultIsOpen`).
	 */
	isOpen?: boolean;
	/** Initial open state of an uncontrolled popover (`isOpen` is `undefined`). Defaults to `false`. */
	defaultIsOpen?: boolean;
	/** Click handler */
	onClick?: (event: MouseEvent) => void;
	/** Called after the popover dialog has closed (unmounted). There is no triggering event, so `event` is `undefined`. */
	onClose?: (event: undefined, data: PopoverCloseData) => void;
	/** Focus handler */
	onFocus?: (event: FocusEvent) => void;
	/** Key down handler */
	onKeyDown?: (event: KeyboardEvent) => void;
	/** Mouse down handler */
	onMouseDown?: (event: MouseEvent) => void;
	/** Mouse enter handler */
	onMouseEnter?: (event: MouseEvent) => void;
	/** Mouse leave handler */
	onMouseLeave?: (event: MouseEvent) => void;
	/** Called after the popover dialog has opened and rendered. There is no triggering event, so `event` is `undefined`. */
	onOpen?: (event: undefined, data: PopoverOpenData) => void;
	/**
	 * Called when the popover requests to open (trigger click, or hover/focus with `openOn` `hover`),
	 * controlled or not. `data.trigger` says why. A controlled popover opens only if the parent sets
	 * `isOpen` to `true`.
	 */
	onRequestOpen?: (
		event: MouseEvent | FocusEvent,
		data: PopoverRequestOpenData
	) => void;
	/**
	 * Called when the popover requests to close, controlled or not. `data.trigger` says why. `event` is
	 * the triggering click or key event, the native `mousedown`/`touchstart` event for `clickOutside`,
	 * or `undefined` when there is none (`mouseLeave` timer, `newPopover`). A controlled popover closes
	 * only if the parent sets `isOpen` to `false`.
	 */
	onRequestClose?: (
		event: PopoverRequestCloseEvent,
		data: PopoverRequestCloseData
	) => void;
	/** Custom target element getter */
	onRequestTargetElement?: () => HTMLElement | null;
	/**
	 * What on the first child opens the popover: `click` (the default), `hover`, or `hybrid` (click
	 * or hover). `none` makes the first child only an anchor that the popover points at, such as
	 * the target of a walkthrough step: Popover leaves its markup and handlers alone, and the
	 * parent opens and closes the popover through `isOpen`.
	 */
	openOn?: 'click' | 'hover' | 'hybrid' | 'none';
	/** Overlay for click-outside on iframes */
	overlay?:
		boolean | ((isOpen: boolean, overlayElement: HTMLSpanElement) => void);
	/** Positioning strategy */
	position?: PopoverPosition;
	/** Walkthrough step text */
	stepText?: string;
	/** Styles for the root element: the `div` that wraps the trigger. To style the dialog, use `styleDialog`. */
	style?: CSSProperties;
	/** Styles for the `.slds-popover` dialog element */
	styleDialog?: CSSProperties;
	/** Styles for the `.slds-popover__footer` element */
	styleFooter?: CSSProperties;
	/** @deprecated Use `className`, which lands on the same element. */
	triggerClassName?: string | string[] | Record<string, boolean>;
	/** Delay before closing on hover (ms) */
	hoverCloseDelay?: number;
}

/** The `feature` variant, the only one with an `icon`. */
interface PopoverFeatureVariantProps {
	/** Popover variant */
	variant: 'feature';
	/** Icon for the feature variant */
	icon?: ReactNode;
}

/** Every other variant. */
interface PopoverOtherVariantProps {
	/** Popover variant */
	variant?: Exclude<PopoverVariant, 'feature'>;
	icon?: never;
}

/**
 * The dialog is named by `heading`, or by the `id` of another element in
 * `ariaLabelledby`, not both.
 */
export type PopoverLabelProps =
	| {
			/** Popover heading */
			heading?: ReactNode;
			ariaLabelledby?: never;
	  }
	| {
			heading?: never;
			/** HTML id of the heading element that labels the dialog. Use instead of `heading`. */
			ariaLabelledby: string;
	  };

/**
 * Props for the Popover component: `icon` is feature-only, and `heading`
 * and `ariaLabelledby` are exclusive.
 */
export type PopoverProps = PopoverBaseProps &
	(PopoverFeatureVariantProps | PopoverOtherVariantProps) &
	PopoverLabelProps;

/**
 * Props removed from the public API. Still destructured so they never reach
 * the DOM, and reported on mount.
 */
interface PopoverRemovedProps {
	closeButtonAssistiveText?: unknown;
	offset?: unknown;
}

// Nubbin positions for export (legacy)
export const PopoverNubbinPositions = [
	'top left',
	'top',
	'top right',
	'bottom left',
	'bottom',
	'bottom right',
];

const defaultAssistiveText: PopoverAssistiveText = {
	closeButton: 'Close dialog',
};

/**
 * The Popover component is a non-modal dialog. It should be paired with a clickable
 * trigger such as a Button. It traps focus from the page and must be exited if focus
 * needs to be outside the Popover.
 */
const Popover = forwardRef<HTMLDivElement, PopoverProps>((props, ref) => {
	const {
		align = 'right',
		assistiveText: propAssistiveText,
		ariaLabelledby,
		children,
		body,
		classNameBody,
		classNameFooter,
		footerClassName,
		className,
		classNameDialog,
		contentsClassName,
		disabled = false,
		footer,
		footerStyle,
		footerWalkthroughActions,
		hasNoCloseButton = false,
		hasNoNubbin = false,
		hasStaticAlignment = false,
		hasNoTriggerStyles = false,
		heading,
		icon,
		id: propId,
		isOpen: controlledIsOpen,
		defaultIsOpen = false,
		offset,
		onClick,
		onClose,
		onFocus,
		onKeyDown,
		onMouseDown,
		onMouseEnter,
		onMouseLeave,
		onOpen,
		onRequestOpen,
		onRequestClose,
		onRequestTargetElement,
		openOn = 'click',
		overlay: overlayProp,
		position = 'absolute',
		stepText,
		style,
		styleDialog,
		styleFooter,
		triggerClassName,
		variant = 'base',
		hoverCloseDelay = 300,
		closeButtonAssistiveText,
	} = props as PopoverBaseProps &
		PopoverRemovedProps & {
			ariaLabelledby?: string;
			heading?: ReactNode;
			icon?: ReactNode;
			variant?: PopoverVariant;
		};

	// `check-props.js` is not wired up (its trigger and heading checks predate v11), so the
	// renamed and removed props are checked here.
	useEffect(() => {
		if (process.env.NODE_ENV !== 'production') {
			const createDocUrl = getComponentDocFn(componentDoc);
			const renamedProps: [string, unknown, string][] = [
				['contentsClassName', contentsClassName, 'classNameDialog'],
				['footerClassName', footerClassName, 'classNameFooter'],
				['footerStyle', footerStyle, 'styleFooter'],
				['triggerClassName', triggerClassName, 'className'],
			];
			renamedProps.forEach(([oldProp, value, newProp]) => {
				deprecatedProperty(
					POPOVER,
					value,
					oldProp,
					newProp,
					createDocUrl(newProp)
				);
			});
			const removedProps: [string, unknown, string | undefined][] = [
				[
					'closeButtonAssistiveText',
					closeButtonAssistiveText,
					"Use `assistiveText={{ closeButton: '...' }}` instead.",
				],
				['offset', offset, undefined],
			];
			removedProps.forEach(([oldProp, value, comment]) => {
				sunsetProperty(POPOVER, value, oldProp, comment);
			});
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []); // Only run on mount

	const generatedId = useId();
	const id = propId || generatedId;
	const context = useContext(IconSettingsContext);

	const assistiveText = { ...defaultAssistiveText, ...propAssistiveText };

	// State
	const [currentIsOpen, setIsOpen] = useControllableState(
		controlledIsOpen,
		defaultIsOpen
	);

	// Refs
	const triggerRef = useRef<HTMLDivElement>(null);
	const dialogRef = useRef<HTMLElement>(null);
	const isHoverRef = useRef(false);
	const isClosingRef = useRef<ReturnType<typeof setTimeout> | null>(null);
	const overlayRef = useRef<HTMLSpanElement | null>(null);
	const isUnmountingRef = useRef(false);

	// Derived state
	const isOpen = !disabled && currentIsOpen;

	// Get target element for positioning
	const getTargetElement = useCallback(() => {
		if (onRequestTargetElement) {
			const target = onRequestTargetElement();
			if (target) return target;
		}
		return triggerRef.current;
	}, [onRequestTargetElement]);

	// Handle dialog close (when unmounted)
	const handleDialogClose = useCallback(
		(
			_event?: React.SyntheticEvent,
			data?: { componentWillUnmount?: boolean }
		) => {
			const componentWillUnmount = data?.componentWillUnmount || false;

			if (currentOpenPopover?.getId() === id) {
				currentOpenPopover = null;
			}

			if (onClose) {
				onClose(undefined, { componentWillUnmount });
			}
		},
		[id, onClose]
	);

	// Handle dialog open (after it has rendered)
	const handleDialogOpen = useCallback(
		(_event?: unknown, data?: { portal?: HTMLElement }) => {
			if (onOpen) {
				onOpen(undefined, { portal: data?.portal });
			}
		},
		[onOpen]
	);

	// Handle close
	const handleClose = useCallback(
		(event: PopoverRequestCloseEvent, data: PopoverRequestCloseData) => {
			if (isOpen) {
				if (onRequestClose) {
					onRequestClose(event, data);
				}

				if (currentOpenPopover?.getId() === id) {
					currentOpenPopover = null;
				}

				setIsOpen(false);
				isHoverRef.current = false;
			}
		},
		[isOpen, id, onRequestClose, setIsOpen]
	);

	// Latest `handleClose`, so the "close the other open popover" path does not call a stale
	// closure from when this popover opened (whose `isOpen` was still `false`).
	const handleCloseRef = useRef(handleClose);
	useEffect(() => {
		handleCloseRef.current = handleClose;
	}, [handleClose]);

	// Handle open
	const handleOpen = useCallback(
		(event: MouseEvent | FocusEvent, trigger: PopoverRequestOpenTrigger) => {
			if (!isOpen && !disabled) {
				onRequestOpen?.(event, { trigger });

				// Close any other open popover
				if (currentOpenPopover && currentOpenPopover.getId() !== id) {
					currentOpenPopover.handleClose(undefined, {
						trigger: 'newPopover',
						id: currentOpenPopover.getId(),
					});
				}

				currentOpenPopover = {
					handleClose: (event, data) => handleCloseRef.current(event, data),
					getId: () => id,
				};

				setIsOpen(true);
			}
		},
		[isOpen, disabled, id, onRequestOpen, setIsOpen]
	);

	// Handle cancel (close button or escape)
	const handleCancel = useCallback(
		(event: MouseEvent | KeyboardEvent) => {
			handleClose(event, { trigger: 'cancel' });
		},
		[handleClose]
	);

	// Request a close on a mousedown outside the popover. The container holds the trigger
	// and an inline dialog; a dialog in a portal carries the ignore class instead.
	const handleClickOutside = useCallback(
		(event: globalThis.MouseEvent | TouchEvent) => {
			handleClose(event, { trigger: 'clickOutside' });
		},
		[handleClose]
	);
	useClickOutside(triggerRef, handleClickOutside, {
		enabled: isOpen,
		ignoreClass: `ignore-click-${id}`,
	});

	// Handle mouse enter
	const handleMouseEnter = useCallback(
		(event: MouseEvent) => {
			isHoverRef.current = true;

			if (!isOpen && openOn === 'hover') {
				handleOpen(event, 'mouseEnter');
			} else {
				if (isClosingRef.current) {
					clearTimeout(isClosingRef.current);
				}
			}

			if (onMouseEnter) {
				onMouseEnter(event);
			}
		},
		[isOpen, openOn, handleOpen, onMouseEnter]
	);

	// Handle mouse leave
	const handleMouseLeave = useCallback(
		(event: MouseEvent) => {
			if (isOpen) {
				if (isClosingRef.current) {
					clearTimeout(isClosingRef.current);
				}
				isClosingRef.current = setTimeout(() => {
					handleClose(undefined, { trigger: 'mouseLeave' });
				}, hoverCloseDelay);
			}

			if (onMouseLeave) {
				onMouseLeave(event);
			}
		},
		[isOpen, hoverCloseDelay, handleClose, onMouseLeave]
	);

	// Handle click
	const handleClick = useCallback(
		(event: MouseEvent, triggerOnClickCallback?: (e: MouseEvent) => void) => {
			if (!isOpen) {
				handleOpen(event, 'triggerClick');
			} else {
				handleClose(event, { trigger: 'triggerClick' });
			}

			if (onClick) {
				onClick(event);
			}

			if (triggerOnClickCallback) {
				triggerOnClickCallback(event);
			}
		},
		[isOpen, handleOpen, handleClose, onClick]
	);

	// Handle focus
	const handleFocus = useCallback(
		(event: FocusEvent) => {
			if (!isOpen) {
				handleOpen(event, 'focus');
			}

			if (onFocus) {
				onFocus(event);
			}
		},
		[isOpen, handleOpen, onFocus]
	);

	// Toggle from keyboard
	// `handleKeyDown` is only attached to the open dialog, so this only ever closes it (Escape).
	const toggleOpenFromKeyboard = useCallback(
		(event: KeyboardEvent) => {
			if (isOpen) {
				handleCancel(event);
			}
		},
		[isOpen, handleCancel]
	);

	// Handle key down
	const handleKeyDown = useCallback(
		(event: KeyboardEvent) => {
			if (event.key) {
				if (event.key !== KEYS.TAB) {
					keyboardNavigableDialog({
						event,
						isOpen,
						handleClick: (e: MouseEvent) => handleClick(e),
						key: event.key,
						eventTarget: event.target,
						// keyboardNavigableDialog calls `toggleOpen()` without the event; pass it through
						toggleOpen: () => toggleOpenFromKeyboard(event),
						trigger: triggerRef.current,
					});
				}
				if (onKeyDown) {
					onKeyDown(event);
				}
			}
		},
		[isOpen, handleClick, toggleOpenFromKeyboard, onKeyDown]
	);

	// Render overlay for click-outside detection
	const renderOverlay = useCallback(
		(shouldShow: boolean) => {
			if (typeof overlayProp === 'function' && documentDefined) {
				overlayProp(shouldShow, overlay);
			} else if (
				overlayProp &&
				shouldShow &&
				!overlayRef.current &&
				documentDefined
			) {
				overlayRef.current = overlay;
				document.querySelector('body')?.appendChild(overlay);
			} else if (!shouldShow && overlayRef.current?.parentNode) {
				overlayRef.current.parentNode.removeChild(overlayRef.current);
				overlayRef.current = null;
			}
		},
		[overlayProp]
	);

	// Container ref callback
	const setContainerRef = useCallback(
		(component: HTMLDivElement | null) => {
			(triggerRef as React.RefObject<HTMLDivElement | null>).current =
				component;
			if (typeof ref === 'function') {
				ref(component);
			} else if (ref) {
				ref.current = component;
			}
		},
		[ref]
	);

	// Dialog ref callback
	const setMenuRef = useCallback((component: HTMLElement | null) => {
		(dialogRef as React.RefObject<HTMLElement | null>).current = component;
	}, []);

	// Cleanup on unmount
	useEffect(() => {
		return () => {
			isUnmountingRef.current = true;
			if (isClosingRef.current) {
				clearTimeout(isClosingRef.current);
				isClosingRef.current = null;
			}
			if (currentOpenPopover?.getId() === id) {
				currentOpenPopover = null;
			}
			renderOverlay(false);
		};
	}, [id, renderOverlay]);

	// Update overlay when isOpen changes
	useEffect(() => {
		renderOverlay(isOpen);
	}, [isOpen, renderOverlay]);

	// Render header
	const renderHeader = () => {
		const hasThemedHeader = variant === 'error' || variant === 'warning';
		const hasDefinedHeader = heading || hasThemedHeader;

		if (
			!hasDefinedHeader ||
			variant === 'walkthrough-action' ||
			variant === 'feature'
		) {
			return null;
		}

		const headerIcon = {
			error: <Icon category="utility" name="error" size="x-small" inverse />,
			warning: (
				<Icon category="utility" name="warning" size="x-small" inverse />
			),
		};

		if (hasThemedHeader) {
			return (
				<header className="slds-popover__header">
					<MediaObject
						body={
							<h2
								id={ariaLabelledby || `${id}-dialog-heading`}
								className="slds-truncate slds-text-heading_medium"
								title={typeof heading === 'string' ? heading : undefined}
							>
								{heading}
							</h2>
						}
						figure={headerIcon[variant as 'error' | 'warning']}
						verticalCenter
					/>
				</header>
			);
		}

		return (
			<header
				className={classNames('slds-popover__header', {
					'slds-p-vertical_medium': variant === 'walkthrough',
				})}
			>
				<h2
					id={ariaLabelledby || `${id}-dialog-heading`}
					className={classNames({
						'slds-text-heading_small': variant !== 'walkthrough',
						'slds-text-heading_medium': variant === 'walkthrough',
					})}
				>
					{heading}
				</h2>
			</header>
		);
	};

	// Render body
	const renderBody = () => {
		if (variant === 'error' || variant === 'warning') {
			return (
				<div
					id={`${id}-dialog-body`}
					className={classNames('slds-popover__body', classNameBody as string)}
				>
					{body}
				</div>
			);
		}

		if (variant === 'walkthrough-action' || variant === 'feature') {
			return (
				<div
					className={classNames('slds-popover__body', classNameBody as string)}
					id={`${id}-dialog-body`}
				>
					<div className="slds-media">
						<div className="slds-media__figure">
							{variant === 'walkthrough-action' ? (
								<Icon
									category="utility"
									name="touch_action"
									size="small"
									inverse
								/>
							) : (
								icon
							)}
						</div>
						<div className="slds-media__body">
							{heading && (
								<h2
									id={ariaLabelledby || `${id}-dialog-heading`}
									className="slds-text-heading_small"
								>
									{heading}
								</h2>
							)}
							{body}
							{stepText && (
								<p className="slds-m-top_medium slds-text-title">{stepText}</p>
							)}
						</div>
					</div>
				</div>
			);
		}

		return (
			<div
				id={`${id}-dialog-body`}
				className={classNames('slds-popover__body', classNameBody as string)}
			>
				{body}
			</div>
		);
	};

	// Render footer
	const renderFooter = () => {
		const footerClassNames = classNames(
			'slds-popover__footer',
			footerClassName,
			classNameFooter
		);
		const footerStyles =
			footerStyle || styleFooter
				? { ...footerStyle, ...styleFooter }
				: undefined;

		if (footer) {
			return (
				<footer className={footerClassNames} style={footerStyles}>
					{footer}
				</footer>
			);
		}

		if (
			variant !== 'walkthrough-action' &&
			(footerWalkthroughActions || stepText)
		) {
			return (
				<footer className={footerClassNames} style={footerStyles}>
					<div className="slds-grid slds-grid_vertical-align-center">
						{stepText && <span className="slds-text-title">{stepText}</span>}
						{footerWalkthroughActions && (
							<div
								className="slds-col_bump-left"
								style={{ display: 'inline-block' }}
							>
								{footerWalkthroughActions}
							</div>
						)}
					</div>
				</footer>
			);
		}

		return null;
	};

	// Render dialog
	const renderDialog = () => {
		if (!isOpen) return null;

		const outsideClickIgnoreClass = `ignore-click-${id}`;

		return (
			<Dialog
				hasNubbin={!hasNoNubbin}
				align={align}
				contentsClassName={classNames(
					contentsClassName,
					'ignore-react-onclickoutside',
					'slds-popover',
					{ 'slds-popover_error': variant === 'error' },
					{
						'slds-popover_walkthrough':
							variant === 'walkthrough' ||
							variant === 'walkthrough-action' ||
							variant === 'feature',
					},
					{
						'slds-popover_walkthrough-alt': variant === 'walkthrough-action',
					},
					{ 'slds-popover_feature': variant === 'feature' },
					{ 'slds-popover_warning': variant === 'warning' },
					classNameDialog
				)}
				context={context}
				hasStaticAlignment={hasStaticAlignment}
				onClose={handleDialogClose}
				onOpen={handleDialogOpen}
				onKeyDown={handleKeyDown}
				onMouseEnter={openOn === 'hover' ? handleMouseEnter : undefined}
				onMouseLeave={openOn === 'hover' ? handleMouseLeave : undefined}
				outsideClickIgnoreClass={outsideClickIgnoreClass}
				onRequestTargetElement={getTargetElement}
				position={position}
				style={styleDialog}
				variant="popover"
				ref={setMenuRef}
				containerProps={{
					id: `${id}-popover`,
					'aria-labelledby': ariaLabelledby || `${id}-dialog-heading`,
					'aria-describedby': `${id}-dialog-body`,
				}}
			>
				{!hasNoCloseButton && (
					<Button
						assistiveText={{ icon: assistiveText.closeButton }}
						iconCategory="utility"
						iconName="close"
						className={classNames(
							'slds-button slds-button_icon-small slds-float_right slds-popover__close slds-button_icon',
							{
								'slds-button_icon-inverse':
									variant === 'walkthrough' ||
									variant === 'walkthrough-action' ||
									variant === 'feature',
							}
						)}
						onClick={handleCancel}
						variant="icon"
						inverse={variant === 'error' || variant === 'warning'}
					/>
				)}
				{renderHeader()}
				{renderBody()}
				{renderFooter()}
			</Dialog>
		);
	};

	// Clone trigger element
	const otherChildren: ReactNode[] = [];
	let clonedTrigger: ReactNode = null;

	React.Children.forEach(children, (child, index) => {
		if (index === 0 && openOn === 'none') {
			// An anchor only: the popover is positioned against it, nothing more
			clonedTrigger = child;
		} else if (index === 0 && React.isValidElement(child)) {
			const childProps = child.props as Record<string, unknown>;
			// The trigger's own handlers run alongside the popover's instead of being replaced.
			// `onClick` already calls the trigger's after the popover's (see `handleClick`).
			const childOnClick = childProps.onClick;
			const triggerProps = mergeProps(
				{
					'aria-haspopup': 'dialog',
					id,
					onClick:
						openOn === 'click' || openOn === 'hybrid'
							? (event: MouseEvent) => {
									handleClick(event, childOnClick as (e: MouseEvent) => void);
								}
							: childOnClick,
					onFocus: openOn === 'hover' ? handleFocus : undefined,
					onMouseDown,
					onMouseEnter:
						openOn === 'hover' || openOn === 'hybrid'
							? handleMouseEnter
							: undefined,
					onMouseLeave:
						openOn === 'hover' || openOn === 'hybrid'
							? handleMouseLeave
							: undefined,
					// `??` so a trigger can opt out of the tab order with -1 (or 0 as a string)
					tabIndex: childProps.tabIndex ?? 0,
				},
				{
					onFocus: childProps.onFocus,
					onMouseDown: childProps.onMouseDown,
					onMouseEnter: childProps.onMouseEnter,
					onMouseLeave: childProps.onMouseLeave,
				}
			);
			clonedTrigger = React.cloneElement(child, triggerProps);
		} else if (child) {
			otherChildren.push(child);
		}
	});

	const containerStyles: CSSProperties = {
		display: hasNoTriggerStyles ? undefined : 'inline-block',
		...style,
	};

	return (
		<div
			className={classNames(triggerClassName, className) || undefined}
			style={containerStyles}
			ref={setContainerRef}
		>
			{clonedTrigger}
			{otherChildren.length > 0 ? otherChildren : null}
			{renderDialog()}
		</div>
	);
});

Popover.displayName = POPOVER;

export default Popover;
