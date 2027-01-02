/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */
import React from 'react';

import PropTypes from 'prop-types';

import {
	computePosition,
	autoUpdate,
	flip,
	shift,
	platform,
} from '@floating-ui/dom';
import { dequal as isEqual } from 'dequal';

// ### classNames
// [github.com/JedWatson/classnames](https://github.com/JedWatson/classnames)
// This project uses `classnames`, "a simple javascript utility for conditionally
// joining classNames together."
import classNames from 'classnames';

import Portal from './portal';
import EventUtil from '../../../../utilities/event';
import KEYS from '../../../../utilities/key-code';
import DOMElementFocus from '../../../../utilities/dom-element-focus';
import {
	getNubbinMargins,
	getNubbinClassName,
	mapPropToPopperPlacement,
} from '../../../../utilities/dialog-helpers';

import { DIALOG } from '../../../../utilities/constants';

// #### Dialog doesn't pass down <IconSettings> context so repassing it here.
import IconSettings, { IconSettingsContext } from '../../../icon-settings';
import useDirection from '../../../direction-settings/private/use-direction';

/*
 * A Dialog is content that is separate from the typical flow of a page. It typically overlays other elements in the document flow. This is achieved with elevation (`z-index`) and one of the following: relative position, absolute position, or a new top-level React render tree (portal). A boundary element is a scrolling ancestor element or the edge of the browser (window/viewport). This element typically has an overflow (overflow-y/overflow-x) style that is scroll, hidden, or auto. Inverted placement is the flipping of the overlay element from top to bottom or left to right in order stay within a boundary element.
 *
 * * Dropdown menu (Combobox, DatePicker, et al.) placement is typically bottom-aligned and should be allowed to invert its placement when inside a boundary element this often happens within a modal. Dropdowns should not overflow boundary elements , since most boundary elements scroll vertically and have space for the menu.
 *
 * * If they are hidden, left and right placed overlay elements (such as Popover and Tooltip) should be placed within a portal element attached to the DOM <body>, but styled to align to its target/trigger. Since scrolling typically occurs on the vertical axis, this allows them to overflow boundary elements and still allow scrolling of content, yet still invert placement for the browser viewport. Portal elements are only necessary if an original ancestor boundary element exists. **No portals are created by default.**
 *
 * * Nubbins/arrows should be repositioned for any new placement/alignment.
 *
 * Allow Overflowing of Boundary Element: Allow applications to create a portal element attached to the DOM <body> to be outside of boundary elements if manual testing shows confusing alignment/poor usability/readability. This should be exception and not the default.
 *
 * Allow Inverted placement: Allow applications to prevent inverted placement if manual testing shows confusing alignment/poor usability/readability.
 *
 * ### How this new Dialog component works
 * * There is no longer an inline render within components. All overlays should go through `Dialog`. `position: relative` just passes on the markup with some additional event listeners. No positional library is used.
 * * The default `position: absolute` will run through three renders. It will first render the overlay at `0px/0px` offset of its parent. It will then store the target DOM node, once the DOM node is set, a state change will occur and tell a PopperJS instance to be created on update, once it is created, a third render is done to update the styles created by PopperJS.
 * * `position: overflowBoundaryElement` will do the same three renders as `absolute` except that the initial render will create a disconnected render tree (portal) on the `body`. Then, the position will change once the target is stored. The portal itself will be rendered multiple times. The first will result in `onOpen` executing. Each update will result in a re-render of the disconnected render-tree.
 *
 * This component is private.
 */
class Dialog extends React.Component {
	static displayName = DIALOG;

	static propTypes = {
		/**
		 * Alignment of the dialog with respect to the target (assuming left-to-right language direction). For example,
		 * a value of 'left bottom' indicates that the dialog will be rendered below and left-aligned with the target.
		 * Note that setting the direction prop to "rtl" will flip the resulting dialog alignment.
		 */
		align: PropTypes.oneOf([
			'top',
			'top left',
			'top right',
			'right',
			'right top',
			'right bottom',
			'bottom',
			'bottom left',
			'bottom right',
			'left',
			'left top',
			'left bottom',
		]),
		/**
		 * CSS classes to be added to the absolutely positioned element.
		 */
		className: PropTypes.oneOfType([
			PropTypes.array,
			PropTypes.object,
			PropTypes.string,
		]),
		/**
		 * CSS classes to be added to the wrapping `div` of the contents of the dialog.
		 */
		contentsClassName: PropTypes.oneOfType([
			PropTypes.array,
			PropTypes.object,
			PropTypes.string,
		]),
		/**
		 * Contents of dialog
		 */
		children: PropTypes.node.isRequired,
		/**
		 * Closes dialog when tab key is pressed
		 */
		closeOnTabKey: PropTypes.bool,
		/**
		 * Props passed along to wrapping div. This allows one less wrapping `div` to be in the markup. dialog children are expected to be wrapper in a single `div`.
		 */
		containerProps: PropTypes.object,
		/**
		 * Establishes directional context for component. Defaults to left-to-right.
		 * The wrapper below sets it from `DirectionSettings`.
		 */
		direction: PropTypes.oneOf(['ltr', 'rtl']),
		/**
		 * Will show the nubbin pointing from the dialog to the reference element. Positioning and offsets will be handled.
		 */
		hasNubbin: PropTypes.bool,
		/**
		 * With `hasNubbin`, keeps the nubbin's offset but doesn't draw it, for a component that draws its own (Tooltip `hasAnchoredNubbin`).
		 */
		isNubbinHidden: PropTypes.bool,
		/**
		 * By default, dialogs will flip their alignment (such as bottom to top) if they extend beyond a boundary element such as a scrolling parent or a window/viewpoint. `hasStaticAlignment` disables this behavior and allows this component to extend beyond boundary elements.
		 */
		hasStaticAlignment: PropTypes.bool,
		/**
		 * Sets the dialog width to the width of either 'target' (Menus attached to `input` typically follow this UX pattern), 'menu' or 'none.
		 */
		inheritWidthOf: PropTypes.oneOf(['target', 'menu', 'none']),
		/**
		 * DEPRECATED - do not add checkProp deprecation message at this level. It is handled at higher level components.
		 * TODO - to be removed.
		 * Offset adds pixels to the absolutely positioned dropdown menu in the format: ([vertical]px [horizontal]px). SHOULD BE OBJECT -----------
		 */
		offset: PropTypes.string,
		/**
		 * Called when dialog closes and unmounts.
		 */
		onClose: PropTypes.func,
		/**
		 * Called when a key pressed.
		 */
		onKeyDown: PropTypes.func,
		/**
		 * Called when mouse hovers over the trigger button. This is only called if `this.props.openOn` is set to `hover`.
		 */
		onMouseEnter: PropTypes.func,
		/**
		 * Called when mouse hover leaves the trigger button. This is only called if `this.props.openOn` is set to `hover`.
		 */
		onMouseLeave: PropTypes.func,
		/**
		 * Called when dialog opens (that is mounts). The parameters are `undefined, { portal: this.portal }`.
		 */
		onOpen: PropTypes.func,
		/**
		 * React component to be aligned with. Function should return a DOM `ref` from the parent component.
		 */
		onRequestTargetElement: PropTypes.func.isRequired,
		/**
		 * Triggered when an item in the menu is clicked.
		 */
		outsideClickIgnoreClass: PropTypes.string,
		/**
		 * If a dialog is `positione="overflowBoundaryElement"`, it will be rendered in a portal or separate render tree. This `portalMount` callback will be triggered instead of the the default `ReactDOM.unstable_renderSubtreeIntoContainer` and the function will mount the portal itself. Consider the following code that bypasses the internal mount and uses an Enzyme wrapper to mount the React root tree to the DOM.
		 *
		 * ```
		 * <Popover
		 *   isOpen
		 *   portalMount={({ instance, reactElement, domContainerNode }) => {
		 *     portalWrapper = Enzyme.mount(reactElement, { attachTo: domContainerNode });
		 *   }}
		 *   onOpen={() => {
		 *     expect(portalWrapper.find(`#my-heading`)).to.exist;
		 *     done();
		 *   }}
		 *   />
		 * ```
		 */
		portalMount: PropTypes.func,
		/**
		 * Please select one of the following:
		 * * `absolute` - (default) The dialog will use `position: absolute` and style attributes to position itself. This allows inverted placement or flipping of the dialog.
		 * * `overflowBoundaryElement` - The dialog will overflow scrolling parents. Use on elements that are aligned to the left or right of their target and don't care about the target being within a scrolling parent. Typically this is a popover or tooltip. Dropdown menus can usually open up and down if no room exists. In order to achieve this a portal element will be created and attached to `body`. This element will render into that detached render tree.
		 * * `relative` - No styling or portals will be used. Menus will be positioned relative to their triggers. This is a great choice for HTML snapshot testing.
		 */
		position: PropTypes.oneOf([
			'absolute',
			'overflowBoundaryElement',
			'relative',
		]).isRequired,
		/**
		 * An object of CSS styles that are applied to the immediate parent `div` of the contents. Use this instead of margin props.
		 */
		style: PropTypes.object,

		/**
		 * Sets which focus UX pattern to follow. For instance, popovers trap focus and must be exited to regain focus. Dropdowns and Tooltips never have focus.
		 */
		variant: PropTypes.oneOf(['dropdown', 'popover', 'tooltip']),
	};

	static defaultProps = {
		align: 'bottom left',
		direction: 'ltr',
		offset: '0px 0px',
		outsideClickIgnoreClass: 'ignore-react-onclickoutside',
	};

	state = {
		triggerPopperJS: false,
		isOpen: false,
	};

	componentDidMount() {
		// StrictMode calls `componentWillUnmount` and then `componentDidMount`
		// again on the same instance, right after the first mount. That
		// `componentWillUnmount` scheduled its teardown instead of running it, so
		// cancel it: the dialog is still open, and its consumer must not see a
		// close and a second open.
		if (this.pendingTeardown) {
			this.pendingTeardown = null;
			this.restorePopper();
			return;
		}
		this.isMounting = true;
		queueMicrotask(() => {
			this.isMounting = false;
		});
		if (
			this.props.position === 'absolute' ||
			this.props.position === 'relative'
		) {
			this.handleOpen();
		}
	}

	componentDidUpdate(prevProps, prevState) {
		// Re-run positioning only when a prop that actually feeds the position
		// calculation changes. `autoUpdate` (set up in `createPopper`) already
		// re-runs on scroll/resize/layout shifts, so calling `floatingUpdate()`
		// on *every* render — including the re-renders our own `setState`
		// triggers — just recomputes the same position repeatedly. Under jsdom
		// (where each recompute is pure overhead) this multiplied menu-open cost
		// several-fold; in real browsers it was redundant work.
		if (
			this.floatingUpdate &&
			(prevProps.align !== this.props.align ||
				prevProps.direction !== this.props.direction ||
				prevProps.hasStaticAlignment !== this.props.hasStaticAlignment)
		) {
			this.floatingUpdate();
		}
		if (
			this.state.triggerPopperJS === true &&
			prevState.triggerPopperJS === false &&
			(this.props.position === 'absolute' ||
				this.props.position === 'overflowBoundaryElement') &&
			this.dialogContent &&
			this.props.onRequestTargetElement()
		) {
			this.createPopper();
		}
	}

	componentWillUnmount() {
		if (
			this.props.position === 'absolute' ||
			this.props.position === 'overflowBoundaryElement'
		) {
			this.destroyPopper();
		}

		const teardown = () => {
			if (this.pendingTeardown !== teardown) {
				return;
			}
			this.pendingTeardown = null;
			if (this.props.variant === 'popover') {
				DOMElementFocus.teardownScopedFocus();
				DOMElementFocus.returnFocusToStoredElement();
			}
			this.handleClose(undefined, { componentWillUnmount: true });
		};
		this.pendingTeardown = teardown;
		// An unmount in the same task as the mount can be StrictMode's test
		// unmount, which `componentDidMount` follows at once. Wait a microtask
		// so `componentDidMount` can cancel it. Any other unmount is real.
		if (this.isMounting) {
			queueMicrotask(teardown);
		} else {
			teardown();
		}
	}

	// Positioning is destroyed on unmount. After a StrictMode remount, start it
	// again for the dialog content that is already rendered.
	restorePopper = () => {
		if (
			this.state.triggerPopperJS &&
			!this.cleanupFloating &&
			(this.props.position === 'absolute' ||
				this.props.position === 'overflowBoundaryElement') &&
			this.dialogContent &&
			this.props.onRequestTargetElement()
		) {
			this.createPopper();
		}
	};

	getPropOffsetsInPixels = (offsetString) => {
		const offsetArray = offsetString.split(' ');
		return {
			vertical: parseInt(offsetArray[0], 10),
			horizontal: parseInt(offsetArray[1], 10),
		};
	};

	getPopperStyles = () => {
		const { popperData } = this.state;
		if (!this.floatingUpdate || !popperData) {
			return {
				position: 'absolute',
				pointerEvents: 'none',
			};
		}

		const { position } = popperData.offsets.popper;
		const propOffsets = this.getPropOffsetsInPixels(this.props.offset);

		// FIXME before merge - gotta rename from margin to offset
		const nubbinOffsets = this.props.hasNubbin
			? getNubbinMargins(this.state.popperData)
			: { left: 0, top: 0 };

		const left =
			popperData.offsets.popper.left +
			nubbinOffsets.left +
			propOffsets.horizontal;
		const top =
			popperData.offsets.popper.top + nubbinOffsets.top + propOffsets.vertical;

		// A Dropdown with overflowBoundaryElement position and 'align=right' uses max-width instead of inherited children width
		const right = 'inherit';

		return {
			...popperData.style,
			left: isNaN(left) ? 0 : left,
			top: isNaN(top) ? 0 : top,
			right,
			position,
		};
	};

	// Render
	setDialogContent = (component) => {
		this.dialogContent = component;
		if (!this.state.triggerPopperJS) {
			this.setState({ triggerPopperJS: true });
		}
	};

	/**
	 * Events
	 */
	handleClickOutside = () => {
		this.handleClose();
	};

	handleClose = (event, data = {}) => {
		if (!data.componentWillUnmount) {
			this.setState({ triggerPopperJS: true });
		}
		if (this.props.onClose) {
			this.props.onClose(event, data);
		}
	};

	handleClick = (event) => {
		if (event.nativeEvent) {
			event.nativeEvent.preventDefault();
			event.nativeEvent.stopPropagation();
		}
	};

	handleKeyDown = (event) => {
		if (event.key === KEYS.TAB) {
			if (this.props.closeOnTabKey) {
				EventUtil.trap(event);
				this.handleClose(event);
			}
		}

		if (this.props.onKeyDown) {
			this.props.onKeyDown(event);
		}
	};

	handleOpen = () => {
		// Report the open once. The portal can call this again when StrictMode
		// runs its effects a second time.
		if (this.isOpenReported) {
			return;
		}
		this.isOpenReported = true;
		if (this.props.variant === 'popover' && this.dialogContent) {
			DOMElementFocus.storeActiveElement();
			DOMElementFocus.setupScopedFocus({
				ancestorElement: this.dialogContent,
			}); // eslint-disable-line react/no-find-dom-node
			// Don't steal focus from inner elements
			if (!DOMElementFocus.hasOrAncestorHasFocus()) {
				DOMElementFocus.focusAncestor({
					isPortal: this.props.position === 'overflowBoundaryElement',
				});
			}
		}

		if (this.props.onOpen) {
			this.props.onOpen(undefined, { portal: this.dialogContent });
		}
	};

	/**
	 * Positioning API and helper functions
	 *
	 * Uses `@floating-ui/dom` for positioning. Floating UI shares popper v1's
	 * placement vocabulary (`bottom-start`, etc.) and its offset-parent
	 * positioning model, so `mapPropToPopperPlacement` and the nubbin/offset math
	 * in `dialog-helpers` carry over unchanged. `computeFloatingData` reshapes
	 * Floating UI's output into the `popperData` object the rest of this
	 * component and the helpers already consume (`offsets.popper`,
	 * `offsets.reference`, `placement`, `flipped`, `style`).
	 */

	computeFloatingData = (reference, floating) => {
		const requestedPlacement = mapPropToPopperPlacement(
			this.props.align,
			this.props.direction
		);

		// `strategy: 'absolute'` matches popper v1, which positioned relative to
		// the offset parent. Floating UI returns `x`/`y` in that same coordinate
		// space, so the downstream nubbin/offset math is unaffected.
		return computePosition(reference, floating, {
			placement: requestedPlacement,
			strategy: 'absolute',
			// `mapPropToPopperPlacement` already flips the placement for
			// `DirectionSettings`. Floating UI flips `start`/`end` again when the
			// floating element's computed `direction` is `rtl` (as in a portal node
			// with `dir="rtl"`), so tell it the layout is never right-to-left.
			platform: { ...platform, isRTL: () => false },
			// Flip (invert placement) and shift (nudge to stay in view) replace
			// popper v1's `flip` + `preventOverflow` modifiers. Both are disabled
			// when `hasStaticAlignment` is set, matching the prior behavior.
			middleware: this.props.hasStaticAlignment ? [] : [flip(), shift()],
		}).then(({ x, y, placement }) => {
			const referenceRect = reference.getBoundingClientRect();
			return {
				placement,
				// Floating UI resolves flips into the final `placement`; a flip
				// occurred whenever it differs from what we requested. The nubbin
				// class helper keys off this.
				flipped: placement !== requestedPlacement,
				offsets: {
					popper: { left: x, top: y, position: 'absolute' },
					reference: {
						width: referenceRect.width,
						height: referenceRect.height,
					},
				},
				style: {},
			};
		});
	};

	createPopper = () => {
		const reference = this.props.onRequestTargetElement(); // eslint-disable-line react/no-find-dom-node
		const floating = this.dialogContent;

		if (!reference) {
			console.error('Target node not found!', reference); // eslint-disable-line no-console
		}
		if (!floating) {
			console.error('Popper node not found!', floating); // eslint-disable-line no-console
		}
		if (!reference || !floating) {
			return;
		}

		const update = () => {
			this.computeFloatingData(reference, floating).then((popperData) => {
				if (
					!this.state.popperData ||
					!isEqual(popperData.offsets, this.state.popperData.offsets) ||
					popperData.placement !== this.state.popperData.placement
				) {
					this.setState({ popperData });
				}
			});
		};

		// `autoUpdate` re-runs positioning on scroll, resize, and layout shifts —
		// the equivalent of popper v1's `eventsEnabled`. It also invokes `update`
		// once synchronously to establish the initial position, so no separate
		// `update()` call is needed here (a manual call would just recompute the
		// same position a second time). It returns a cleanup function stored for
		// teardown.
		this.cleanupFloating = autoUpdate(reference, floating, update);
		this.floatingUpdate = update;
	};

	destroyPopper = () => {
		if (this.cleanupFloating) {
			this.cleanupFloating();
			this.cleanupFloating = null;
		}
		this.floatingUpdate = null;
	};

	render() {
		let style = {};
		const role =
			this.props.variant === 'popover' ? 'dialog' : this.props.variant;
		if (
			this.props.position === 'absolute' ||
			this.props.position === 'overflowBoundaryElement'
		) {
			style = {
				...style,
				outline: 0,
				...this.getPopperStyles(),
			};
		}

		if (
			this.props.inheritWidthOf === 'target' &&
			this.props.onRequestTargetElement()
		) {
			style.width = this.props
				.onRequestTargetElement()
				.getBoundingClientRect().width;
		} else if (
			this.props.inheritWidthOf === 'menu' &&
			this.dialogContent &&
			this.dialogContent.querySelector('.slds-listbox')
		) {
			// inherit menu renderer width
			style.width = this.dialogContent
				.querySelector('.slds-listbox')
				.getBoundingClientRect().width;
		}

		style = {
			...style,
			...this.props.style,
		};

		const outerTag = this.props.variant === 'popover' ? 'section' : 'div';

		const contents = React.createElement(
			outerTag,
			{
				className:
					classNames(
						{
							'absolute-positioned': this.props.position === 'absolute',
							'portal-positioned':
								this.props.position === 'overflowBoundaryElement',
							[`${this.props.outsideClickIgnoreClass}`]:
								this.props.position === 'overflowBoundaryElement',
						},
						this.props.hasNubbin &&
							!this.props.isNubbinHidden &&
							getNubbinClassName(this.props.align, this.state.popperData),
						this.props.contentsClassName
					) || undefined,

				style,
				onMouseDown: this.props.onMouseDown,
				onKeyDown: this.handleKeyDown,
				onMouseEnter: this.props.onMouseEnter,
				onMouseLeave: this.props.onMouseLeave,
				ref: this.setDialogContent,
				role,
				tabIndex: this.props.variant === 'popover' ? '-1' : undefined,
				...this.props.containerProps,
			},

			this.props.children
		);

		const subRenders = {
			absolute: () => contents,
			relative: () => contents,
			overflowBoundaryElement: () => {
				// Cycle through current context, create object of
				// truthy values, and pass into Portal's context.

				// TODO: Add test when switched to `ReactDOM.createPortal`
				const truthyIconSettingsContext = Object.keys(this.context)
					.filter((key) => Boolean(this.context[key]))
					.reduce(
						(accumulatedContext, key) => ({
							...accumulatedContext,
							...{ [key]: this.context[key] },
						}),
						{}
					);
				// `createPortal` keeps the React context, so `DirectionSettings`
				// reaches the portal contents, and `Portal` sets `dir` on its node.
				const wrapped = (
					<IconSettings {...truthyIconSettingsContext}>{contents}</IconSettings>
				);
				return (
					<Portal onOpen={this.handleOpen} portalMount={this.props.portalMount}>
						{wrapped}
					</Portal>
				);
			},
		};

		return subRenders[this.props.position] && subRenders[this.props.position]();
	}
}

Dialog.contextType = IconSettingsContext;

// Reads the direction from `DirectionSettings`. It overrides a `direction`
// prop, as the `LanguageDirection` HOC did.
const DialogWithDirection = (props) => (
	<Dialog {...props} direction={useDirection()} />
);

DialogWithDirection.displayName = DIALOG;

export default DialogWithDirection;
