/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// # Tooltip

import React, {
	useId,
	useState,
	useEffect,
	useLayoutEffect,
	useRef,
	useCallback,
	useContext,
	type ReactNode,
	type CSSProperties,
	type KeyboardEvent,
	type FocusEvent,
	type MouseEvent,
} from 'react';
import classNames from 'classnames';

import EventUtil from '../../utilities/event';
import { useClickOutside, useControllableState } from '../../utilities/hooks';
import { POPOVER_TOOLTIP } from '../../utilities/constants';
import { renderTrigger } from '../../utilities/merge-props';
import type { TriggerRender } from '../../types/common';

import Dialog from '../utilities/private/dialog';
import Icon from '../icon';
// eslint-disable-next-line import/no-cycle
import Button from '../button';

// This component's `checkProps` which issues warnings to developers about properties when in development mode
import checkProps from './check-props';
import componentDoc from './component.json';
import { IconSettingsContext } from '../icon-settings';

// ### Types

export type { TriggerRender };

export type TooltipAlign =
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

export type TooltipPosition =
	'absolute' | 'overflowBoundaryElement' | 'relative';

export type TooltipTheme = 'info' | 'error';

export type TooltipIconVariant = 'bare' | 'error' | 'inverse' | 'warning';

export type TooltipVariant = 'base' | 'learnMore' | 'list-item';

export interface TooltipAssistiveText {
	/** This text is inside the info icon within the tooltip content and exists to "complete the sentence" for assistive tech users. */
	tooltipTipLearnMoreIcon?: string;
	/** This text is inside the info icon that triggers the tooltip in order to have text within the link. */
	triggerLearnMoreIcon?: string;
}

export interface TooltipLabels {
	/** This label appears in the tooltip after the info icon. */
	learnMoreAfter?: string;
	/** This label appears in the tooltip before the info icon. */
	learnMoreBefore?: string;
}

/**
 * What caused `onRequestOpen` to fire:
 * * `focus`: the trigger received focus
 * * `mouseEnter`: the mouse entered the trigger
 */
export type TooltipRequestOpenTrigger = 'focus' | 'mouseEnter';

/**
 * Data passed to `onRequestOpen`
 */
export interface TooltipRequestOpenData {
	/** What caused the open request */
	trigger: TooltipRequestOpenTrigger;
}

/**
 * What caused `onRequestClose` to fire:
 * * `blur`: focus left the trigger (including Tab from the tooltip)
 * * `cancel`: Escape was pressed on the trigger
 * * `clickOutside`: a click landed outside the tooltip
 * * `mouseLeave`: the mouse left the trigger or the tooltip
 */
export type TooltipRequestCloseTrigger =
	'blur' | 'cancel' | 'clickOutside' | 'mouseLeave';

/**
 * Data passed to `onRequestClose`
 */
/**
 * The event passed to `onRequestClose`. For `clickOutside` it is the native `mousedown` or
 * `touchstart` event. It is `undefined` when the dialog closes without an event.
 */
export type TooltipRequestCloseEvent =
	| MouseEvent<HTMLElement>
	| FocusEvent<HTMLElement>
	| KeyboardEvent<HTMLElement>
	| globalThis.MouseEvent
	| globalThis.TouchEvent
	| undefined;

export interface TooltipRequestCloseData {
	/** What caused the close request */
	trigger: TooltipRequestCloseTrigger;
}

/**
 * Props Tooltip gives its trigger. A `trigger` element has them merged into its own
 * props; a `trigger` function receives them to spread onto the element it returns.
 */
export interface TooltipTriggerProps {
	/** The tooltip's id while it's open */
	'aria-describedby'?: string;
	/** Requests close when the trigger loses focus. */
	onBlur: (event: FocusEvent<HTMLElement>) => void;
	/** Requests open when the trigger gains focus. */
	onFocus: (event: FocusEvent<HTMLElement>) => void;
	/** Requests close on Escape. */
	onKeyDown: (event: KeyboardEvent<HTMLElement>) => void;
	/** Requests open on hover. */
	onMouseEnter: (event: MouseEvent<HTMLElement>) => void;
	/** Requests close when the pointer leaves, after `hoverCloseDelay`. */
	onMouseLeave: (event: MouseEvent<HTMLElement>) => void;
}

export interface TooltipProps {
	/**
	 * Alignment of the Tooltip relative to the element that triggers it.
	 */
	align?: TooltipAlign;
	/**
	 * **Assistive text for accessibility**
	 * This object is merged with the default props object on every render.
	 */
	assistiveText?: TooltipAssistiveText;
	/**
	 * @deprecated Use `trigger`. Each child element is used as a trigger.
	 */
	children?: ReactNode;
	/**
	 * Content inside Tooltip.
	 */
	content?: ReactNode;
	/**
	 * CSS classes to be added to the popover dialog. That is the element with `.slds-popover` on it.
	 */
	dialogClassName?: string | string[] | Record<string, boolean>;
	/**
	 * Enabling this hides the default nubbin, replacing it with one attached directly to the tooltip trigger.
	 */
	hasAnchoredNubbin?: boolean;
	/**
	 * By default, dialogs will flip their alignment if they extend beyond a boundary element.
	 * `hasStaticAlignment` disables this behavior.
	 */
	hasStaticAlignment?: boolean;
	/**
	 * Styles the default info icon trigger that renders when no children are passed. Matches `icon-variant` on `lightning-helptext`.
	 * * `bare` - (default) Default icon color.
	 * * `error` - Red icon, to call out an error.
	 * * `inverse` - White icon, for dark backgrounds.
	 * * `warning` - Yellow icon, to advise caution.
	 */
	iconVariant?: TooltipIconVariant;
	/**
	 * Delay on Tooltip closing in milliseconds. Defaults to 50
	 */
	hoverCloseDelay?: number;
	/**
	 * Delay on Tooltip opening in milliseconds. Defaults to 0
	 */
	hoverOpenDelay?: number;
	/**
	 * A unique ID is needed in order to support keyboard navigation, ARIA support, and connect the popover to the triggering element.
	 */
	id?: string;
	/**
	 * **Text labels for internationalization**
	 */
	labels?: TooltipLabels;
	/**
	 * Open state when the tooltip is controlled. When set, the tooltip only opens and closes when this
	 * prop changes: `isOpen={false}` keeps it closed and `isOpen={true}` keeps it open, whatever the
	 * user does. Handle `onRequestOpen`/`onRequestClose` to update it. Leave it `undefined` for an
	 * uncontrolled tooltip that opens on hover and focus (see `defaultIsOpen`).
	 */
	isOpen?: boolean;
	/**
	 * Initial open state of an uncontrolled tooltip (`isOpen` is `undefined`). Defaults to `false`.
	 */
	defaultIsOpen?: boolean;
	/**
	 * Turns the tooltip off: it never opens and renders no dialog, whatever `isOpen` or
	 * `defaultIsOpen` is. The trigger still renders.
	 */
	isDisabled?: boolean;
	/**
	 * Called when the tooltip requests to open (hover after `hoverOpenDelay`, or focus), controlled or
	 * not. `data.trigger` says why. A controlled tooltip opens only if the parent sets `isOpen` to `true`.
	 */
	onRequestOpen?: (
		event: MouseEvent<HTMLElement> | FocusEvent<HTMLElement>,
		data: TooltipRequestOpenData
	) => void;
	/**
	 * Called when the tooltip requests to close (mouse leave, blur, Escape, click outside), controlled
	 * or not. `data.trigger` says why. For `clickOutside`, `event` is the native `mousedown` or
	 * `touchstart` event. A controlled tooltip closes only if the parent sets `isOpen` to `false`.
	 */
	onRequestClose?: (
		event: TooltipRequestCloseEvent,
		data: TooltipRequestCloseData
	) => void;
	/**
	 * Callback that returns an element or React `ref` to align the Tooltip with.
	 */
	onRequestTargetElement?: () => HTMLElement | null;
	/**
	 * Callback when the info icon in learn more variant is clicked
	 */
	onClickTrigger?: (event: MouseEvent<HTMLAnchorElement>) => void;
	/**
	 * CSS classes to be added to tag with `slds-tooltip-trigger`.
	 */
	triggerClassName?: string | string[] | Record<string, boolean>;
	/**
	 * Please select one of the following:
	 * * `absolute` - (default) The dialog will use `position: absolute` and style attributes to position itself.
	 * * `overflowBoundaryElement` - The dialog will overflow scrolling parents.
	 * * `relative` - No styling or portals will be used.
	 */
	position?: TooltipPosition;
	/**
	 * Custom styles to be added to wrapping triggering `div`.
	 */
	triggerStyle?: CSSProperties;
	/**
	 * Determines the theme of tooltip: for informative purpose (blue background) or warning purpose (red background).
	 */
	theme?: TooltipTheme;
	/**
	 * The element that shows the Tooltip on hover and focus. It must be focusable, such as a
	 * `Button`, an anchor, or an element with `tabIndex`. Pass an element to have Tooltip merge
	 * its trigger props into the element's: event handlers run the element's first, then
	 * Tooltip's, `aria-describedby` is joined, and the element's other props win. Or pass a
	 * function that receives the trigger props (`TooltipTriggerProps`) and returns the trigger.
	 * Without a trigger, Tooltip renders an info icon button.
	 */
	trigger?: TriggerRender<TooltipTriggerProps>;
	/**
	 * Determines the type of the tooltip.
	 */
	variant?: TooltipVariant;
}

/**
 * Props library components set on a Tooltip. Not part of the public API.
 */
export interface TooltipInjectedProps {
	/** Skips the warning for a trigger that isn't tabbable, for triggers focused another way */
	silenceTriggerTabbableWarning?: boolean;
}

const defaultAssistiveText: TooltipAssistiveText = {
	tooltipTipLearnMoreIcon: 'this link',
	triggerLearnMoreIcon: 'Help',
};

const defaultLabels: TooltipLabels = {
	learnMoreAfter: 'to learn more.',
	learnMoreBefore: 'Click',
};

// Renders the trigger slot as a component, so the trigger props' handlers are only
// handed to the slot rather than called from Tooltip's render
const TooltipTrigger = ({
	render,
	triggerProps,
}: {
	render: TriggerRender<TooltipTriggerProps>;
	triggerProps: TooltipTriggerProps;
}) => renderTrigger(render, triggerProps);

/**
 * The Tooltip component is a variant of the Lightning Design System Popover component.
 * This component wraps an element that triggers it to open. It must be a focusable child element
 * (either a button or an anchor), so that keyboard users can navigate to it.
 */
const Tooltip = ({
	align = 'top',
	assistiveText: assistiveTextProp,
	children,
	content = <span>Tooltip</span>,
	dialogClassName,
	hasAnchoredNubbin = false,
	hasStaticAlignment = false,
	hoverCloseDelay = 50,
	hoverOpenDelay = 0,
	iconVariant = 'bare',
	id: idProp,
	labels: labelsProp,
	isOpen: isOpenProp,
	defaultIsOpen = false,
	isDisabled = false,
	onRequestOpen,
	onRequestClose,
	onRequestTargetElement,
	onClickTrigger,
	triggerClassName,
	position = 'absolute',
	triggerStyle,
	theme = 'info',
	trigger,
	variant = 'base',
	silenceTriggerTabbableWarning,
}: TooltipProps & TooltipInjectedProps): React.ReactElement => {
	// Merge assistive text and labels with defaults
	const assistiveText = { ...defaultAssistiveText, ...assistiveTextProp };
	const labels = { ...defaultLabels, ...labelsProp };

	// Context
	const iconSettings = useContext(IconSettingsContext);

	// State
	const [isOpen, setIsOpen] = useControllableState(isOpenProp, defaultIsOpen);
	const [triggerRendered, setTriggerRendered] = useState(false);
	const generatedId = useId();
	// Trigger size for the anchored nubbin, measured once the tooltip opens
	const [triggerSize, setTriggerSize] = useState({ height: 0, width: 0 });

	// Refs
	const triggerRef = useRef<HTMLDivElement>(null);
	const tooltipTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
	const isUnmountingRef = useRef(false);
	// Latest open state, read by the hover/blur/Escape timers
	const isOpenRef = useRef(isOpen);
	useEffect(() => {
		isOpenRef.current = isOpen;
	}, [isOpen]);

	// Check props in development
	useEffect(() => {
		checkProps(
			POPOVER_TOOLTIP,
			{
				align,
				assistiveText,
				children,
				content,
				dialogClassName,
				hasAnchoredNubbin,
				hasStaticAlignment,
				hoverCloseDelay,
				hoverOpenDelay,
				iconVariant,
				id: idProp,
				labels,
				isOpen: isOpenProp,
				onRequestTargetElement,
				onClickTrigger,
				triggerClassName,
				position,
				triggerStyle,
				theme,
				trigger,
				variant,
				silenceTriggerTabbableWarning,
			},
			componentDoc
		);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []); // Only run on mount

	// Cleanup on unmount. Clear the flag on mount: StrictMode unmounts and
	// mounts again, and a flag left `true` would block every open and close.
	useEffect(() => {
		isUnmountingRef.current = false;
		return () => {
			isUnmountingRef.current = true;
			if (tooltipTimeoutRef.current) {
				clearTimeout(tooltipTimeoutRef.current);
			}
		};
	}, []);

	// Get computed values
	const getId = useCallback(() => {
		return idProp || generatedId;
	}, [idProp, generatedId]);

	const getIsOpen = useCallback(
		() => !isDisabled && isOpen,
		[isDisabled, isOpen]
	);

	const getTooltipTarget = useCallback(() => {
		if (onRequestTargetElement) {
			return onRequestTargetElement();
		}

		return triggerRef.current;
	}, [onRequestTargetElement]);

	// Event handlers
	const clearTooltipTimeout = () => {
		if (tooltipTimeoutRef.current) {
			clearTimeout(tooltipTimeoutRef.current);
		}
	};

	const requestOpen = useCallback(
		(
			event: MouseEvent<HTMLElement> | FocusEvent<HTMLElement>,
			trigger: TooltipRequestOpenTrigger
		) => {
			if (isUnmountingRef.current || isDisabled || isOpenRef.current) {
				return;
			}
			onRequestOpen?.(event, { trigger });
			setIsOpen(true);
		},
		[isDisabled, onRequestOpen, setIsOpen]
	);

	const requestClose = useCallback(
		(event: TooltipRequestCloseEvent, trigger: TooltipRequestCloseTrigger) => {
			if (isUnmountingRef.current || !isOpenRef.current) {
				return;
			}
			onRequestClose?.(event, { trigger });
			setIsOpen(false);
		},
		[onRequestClose, setIsOpen]
	);

	// Called by the Dialog on Tab and unmount
	const handleDialogClose = useCallback(
		(
			event?: KeyboardEvent<HTMLElement>,
			data?: { componentWillUnmount?: boolean }
		) => {
			clearTooltipTimeout();
			// The dialog unmounts because the tooltip already closed: nothing to request
			if (data?.componentWillUnmount) {
				return;
			}
			requestClose(event, 'blur');
		},
		[requestClose]
	);

	// Request a close on a mousedown outside the trigger and an inline tooltip. A tooltip
	// in a portal carries the `ignore-react-onclickoutside` class instead.
	const handleClickOutside = useCallback(
		(event: globalThis.MouseEvent | TouchEvent) => {
			clearTooltipTimeout();
			requestClose(event, 'clickOutside');
		},
		[requestClose]
	);
	useClickOutside(triggerRef, handleClickOutside, {
		enabled: !isDisabled && isOpen,
	});

	const handleDialogMouseLeave = useCallback(
		(event: MouseEvent<HTMLElement>) => {
			clearTooltipTimeout();
			requestClose(event, 'mouseLeave');
		},
		[requestClose]
	);

	const scheduleOpen = useCallback(
		(
			event: MouseEvent<HTMLElement> | FocusEvent<HTMLElement>,
			trigger: TooltipRequestOpenTrigger
		) => {
			clearTooltipTimeout();
			tooltipTimeoutRef.current = setTimeout(() => {
				requestOpen(event, trigger);
			}, hoverOpenDelay);
		},
		[hoverOpenDelay, requestOpen]
	);

	const handleMouseEnter = useCallback(
		(event: MouseEvent<HTMLElement>) => scheduleOpen(event, 'mouseEnter'),
		[scheduleOpen]
	);

	const handleFocus = useCallback(
		(event: FocusEvent<HTMLElement>) => scheduleOpen(event, 'focus'),
		[scheduleOpen]
	);

	const scheduleClose = useCallback(
		(
			e: MouseEvent<HTMLElement> | FocusEvent<HTMLElement>,
			trigger: TooltipRequestCloseTrigger
		) => {
			e.stopPropagation();
			clearTooltipTimeout();

			tooltipTimeoutRef.current = setTimeout(() => {
				const { relatedTarget } = e;
				const isHoveringTooltip =
					relatedTarget instanceof Element &&
					(relatedTarget.classList.contains('slds-popover_tooltip') ||
						relatedTarget.classList.contains('slds-popover__body'));

				if (!isHoveringTooltip) {
					requestClose(e, trigger);
				}
			}, hoverCloseDelay);
		},
		[hoverCloseDelay, requestClose]
	);

	const handleMouseLeave = useCallback(
		(e: MouseEvent<HTMLElement>) => scheduleClose(e, 'mouseLeave'),
		[scheduleClose]
	);

	const handleBlur = useCallback(
		(e: FocusEvent<HTMLElement>) => scheduleClose(e, 'blur'),
		[scheduleClose]
	);

	const handleKeyDown = useCallback(
		(e: KeyboardEvent<HTMLElement>) => {
			// The trigger only owns Escape; other keys belong to what it wraps
			if (e.key !== 'Escape') {
				return;
			}

			e.stopPropagation();
			// Also drops a pending open, which would otherwise reopen after this
			clearTooltipTimeout();
			requestClose(e, 'cancel');
		},
		[requestClose]
	);

	// Save trigger ref and trigger re-render once mounted
	const saveTriggerRef = useCallback(
		(component: HTMLDivElement | null) => {
			if (component && triggerRef.current !== component) {
				triggerRef.current = component;
				// Dialog/Popper.js cannot place the popover until
				// the trigger/target DOM node is mounted.
				if (!triggerRendered) {
					setTriggerRendered(true);
				}
			}
		},
		[triggerRendered]
	);

	// Measure the trigger for the anchored nubbin before paint, so it is placed on open.
	// Runs after every render, as the old in-render measurement did, so a trigger that
	// resizes while the tooltip is open is re-measured.
	const isAnchoredNubbinOpen = hasAnchoredNubbin && getIsOpen();
	// eslint-disable-next-line react-hooks/exhaustive-deps -- no deps on purpose; the updater returns the same state when the size is unchanged, so it settles
	useLayoutEffect(() => {
		if (!isAnchoredNubbinOpen || !triggerRef.current) {
			return;
		}
		const { height, width } = triggerRef.current.getBoundingClientRect();
		setTriggerSize((size) =>
			size.height === height && size.width === width ? size : { height, width }
		);
	});

	// Render helpers
	const getAnchoredNubbinStyles = () => {
		if (!hasAnchoredNubbin) {
			return null;
		}

		const alignment = align.split(' ')[0];
		const nubbinContainerStyles: CSSProperties = {
			height: '0',
			position: 'relative',
			width: '0',
		};
		const nubbinStyles: CSSProperties = {
			// Same chain as the SLDS 2 tooltip body, so the nubbin matches it.
			backgroundColor:
				'var(--slds-c-tooltip-color-background, var(--slds-g-color-surface-inverse-1, #16325c))',
			content: '""',
			height: '1rem',
			position: 'absolute',
			transform: 'rotate(45deg)',
			width: '1rem',
		};
		const triggerDimensions = triggerSize;

		switch (alignment) {
			case 'bottom': {
				nubbinContainerStyles.left = `${triggerDimensions.width / 2}px`;
				nubbinContainerStyles.top = `${triggerDimensions.height}px`;
				nubbinStyles.left = '-8px';
				nubbinStyles.top = '3px';
				break;
			}
			case 'left': {
				nubbinContainerStyles.left = '0';
				nubbinContainerStyles.top = `${triggerDimensions.height / 2}px`;
				nubbinStyles.left = '-19px';
				nubbinStyles.top = '-9px';
				break;
			}
			case 'right': {
				nubbinContainerStyles.left = `${triggerDimensions.width}px`;
				nubbinContainerStyles.top = `${triggerDimensions.height / 2}px`;
				nubbinStyles.left = '3px';
				nubbinStyles.top = '-9px';
				break;
			}
			default: {
				// top
				nubbinContainerStyles.left = `${triggerDimensions.width / 2}px`;
				nubbinContainerStyles.top = '0';
				nubbinStyles.left = '-8px';
				nubbinStyles.top = '-19px';
			}
		}

		// The dialog doesn't draw its own nubbin (`isNubbinHidden`); this one is
		// drawn with inline styles, which CSP `style-src` doesn't block.
		return getIsOpen() ? (
			<div style={nubbinContainerStyles}>
				<div style={nubbinStyles} />
			</div>
		) : null;
	};

	const getContent = () => {
		const isInverseIcon = iconVariant === 'inverse';
		const iconColorVariant =
			iconVariant === 'error' || iconVariant === 'warning'
				? iconVariant
				: undefined;

		const triggerProps: TooltipTriggerProps = {
			'aria-describedby': getIsOpen() ? getId() : undefined,
			onBlur: handleBlur,
			onFocus: handleFocus,
			onKeyDown: handleKeyDown,
			onMouseEnter: handleMouseEnter,
			onMouseLeave: handleMouseLeave,
		};

		if (trigger !== undefined) {
			return <TooltipTrigger render={trigger} triggerProps={triggerProps} />;
		}

		// Deprecated: each child element is a trigger
		if (React.Children.count(children) !== 0) {
			return React.Children.map(children, (child) =>
				React.isValidElement(child) ? (
					<TooltipTrigger render={child} triggerProps={triggerProps} />
				) : (
					child
				)
			);
		}

		if (onClickTrigger) {
			return (
				<TooltipTrigger
					render={
						// eslint-disable-next-line jsx-a11y/anchor-is-valid -- SLDS tooltip markup uses an anchor for the clickable trigger
						<a href="#" onClick={EventUtil.trappedHandler(onClickTrigger)}>
							<Icon
								category="utility"
								colorVariant={iconColorVariant}
								inverse={isInverseIcon}
								name="info"
								assistiveText={{
									label: assistiveText.triggerLearnMoreIcon,
								}}
								size="x-small"
							/>
						</a>
					}
					triggerProps={triggerProps}
				/>
			);
		}

		return (
			<TooltipTrigger
				render={
					<Button
						aria-disabled
						assistiveText={{
							icon: assistiveText.triggerLearnMoreIcon,
						}}
						iconCategory="utility"
						iconClassName={
							iconColorVariant && `slds-icon-text-${iconColorVariant}`
						}
						iconName="info"
						// `bare` keeps `slds-button_icon`, which Button drops for `inverse` alone
						iconVariant={isInverseIcon ? 'bare' : undefined}
						inverse={isInverseIcon}
						variant="icon"
					/>
				}
				triggerProps={triggerProps}
			/>
		);
	};

	const getTooltipContent = () => {
		const isErrorTheme = theme === 'error';

		return (
			<div
				className={classNames('slds-popover__body', {
					// Ensure text contrast on error theme (red background needs white text)
					'slds-text-color_inverse': isErrorTheme,
				})}
			>
				{content}
				{variant === 'learnMore' && onClickTrigger ? (
					<div className="slds-m-top_x-small" aria-hidden="true">
						{labels.learnMoreBefore}{' '}
						<Icon
							assistiveText={{
								label: assistiveText.tooltipTipLearnMoreIcon,
							}}
							category="utility"
							inverse
							name="info"
							size="x-small"
						/>{' '}
						{labels.learnMoreAfter}{' '}
					</div>
				) : null}
			</div>
		);
	};

	const getTooltip = () => {
		return getIsOpen() ? (
			<Dialog
				closeOnTabKey
				hasNubbin
				isNubbinHidden={hasAnchoredNubbin}
				contentsClassName={classNames(
					'slds-popover',
					'slds-popover_tooltip',
					{
						'slds-theme_error': theme === 'error',
					},
					dialogClassName
				)}
				align={align}
				context={iconSettings}
				hasStaticAlignment={hasStaticAlignment}
				onClose={handleDialogClose}
				onRequestTargetElement={getTooltipTarget}
				onMouseLeave={handleDialogMouseLeave}
				position={position}
				variant="tooltip"
				containerProps={{
					id: getId(),
				}}
			>
				{getTooltipContent()}
			</Dialog>
		) : (
			<span />
		);
	};

	const containerStyles: CSSProperties = {
		display: 'inline-block',
		lineHeight: 'var(--slds-g-font-line-height-1, 1)',
		...triggerStyle,
	};

	return (
		<div
			className={classNames('slds-tooltip-trigger', triggerClassName)}
			style={containerStyles}
			ref={saveTriggerRef}
		>
			{getAnchoredNubbinStyles()}
			{getContent()}
			{getTooltip()}
		</div>
	);
};

Tooltip.displayName = POPOVER_TOOLTIP;

// The public type hides the injected props
const PublicTooltip: React.FC<TooltipProps> = Tooltip;

export default PublicTooltip;
