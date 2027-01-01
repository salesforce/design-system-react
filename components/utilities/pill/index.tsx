/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

/**
 * This Pill component should be used within a listbox and differs from the standalone Pill component which is typically used for actions (such as a link) and not form fields. This component should be used in conjuction with `PillContainer`.
 */
import assign from 'lodash.assign';

import KEYS from '../../../utilities/key-code';
import mapKeyEventCallbacks from '../../../utilities/key-callbacks';
import EventUtil from '../../../utilities/event';

import BaseSLDSPill, { type PillRef } from '../../../components/pill';

// The listbox pill passes props that the standalone `PillProps` type rejects:
// a string `tabIndex`, a JSX `labels.label`, `icon` and `avatar` together
// (one is `null`), a `null` `onClick`, and an `onRemove` that reads the event.
// eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/consistent-type-assertions -- the listbox pill props above do not match the standalone PillProps union; typing them changes the base Pill API
const SLDSPill = BaseSLDSPill as unknown as React.ComponentType<any>;

export interface PillAssistiveText {
	remove?: string;
}

export interface PillLabels {
	label?: React.ReactNode;
	remove?: string;
	removeTitle?: string;
	title?: string;
}

/**
 * Callbacks of the listbox pill. `D` is the type of `eventData`, which the
 * pill copies into the `data` argument.
 */
export interface PillEvents<D extends object = object> {
	onBlur?: (event: React.FocusEvent) => void;
	/** `event` is `undefined` when Enter activates the pill. */
	onClick?: (event: React.MouseEvent | undefined, data: Partial<D>) => void;
	onFocus?: (event: React.FocusEvent, data: Partial<D>) => void;
	/** Called on render of the active pill when `requestFocus` is set. */
	onRequestFocus?: (event: undefined, data: { ref: PillRef | null }) => void;
	onRequestFocusOnNextPill?: (
		event: React.KeyboardEvent,
		data: Partial<D> & { direction: 'next' }
	) => void;
	onRequestFocusOnPreviousPill?: (
		event: React.KeyboardEvent,
		data: Partial<D> & { direction: 'previous' }
	) => void;
	/** `data` is `eventData` itself, so it is `undefined` without `eventData`. */
	onRequestRemove?: (
		event: React.MouseEvent | React.KeyboardEvent,
		data: D | undefined
	) => void;
}

export interface PillProps<D extends object = object> {
	/**
	 * Pill is the actively focused pill within a pill container. This will request focus on the DOM node.
	 */
	active?: boolean;
	/**
	 * **Assistive text for accessibility**
	 * * `remove`: Informs user of keyboard keys to press in order to remove a pill
	 */
	assistiveText?: PillAssistiveText;
	/**
	 * SLDSAvatar component to show on the left of the pill.
	 */
	avatar?: React.ReactNode;
	/**
	 * Applies the bare style to the component.
	 */
	bare?: boolean;
	/**
	 * Pills are often used for selection of a type of entity such as days in a daypicker. This prop allows you to pass in data that will be passed back to the event handler.
	 */
	eventData?: D;
	/**
	 * Callbacks for various pill events such as click, focus, etc
	 */
	events?: PillEvents<D>;
	/**
	 * Applies the error style to the component.
	 */
	hasError?: boolean;
	/**
	 * The icon next to the pill label.
	 */
	icon?: React.ReactNode;
	/**
	 * Pill Label
	 */
	labels?: PillLabels;
	/**
	 * If true and is active pill in listbox, will trigger `events.onRequestFocus`
	 */
	requestFocus?: boolean;
	/**
	 * Allows the user to tab to the node
	 */
	tabIndex?: number;
}

const defaultProps: Partial<PillProps> = {
	assistiveText: {
		remove: ', Press delete or backspace to remove',
	},
	labels: {
		remove: 'Remove',
	},
	events: {},
};

const handleKeyDown = <D extends object>(
	event: React.KeyboardEvent,
	{ events, data }: { events: PillEvents<D>; data?: D }
) => {
	// Helper function that takes an object literal of callbacks that are triggered with a key event
	mapKeyEventCallbacks(event, {
		callbacks: {
			[KEYS.BACKSPACE]: { callback: events.onRequestRemove, data },
			[KEYS.DELETE]: { callback: events.onRequestRemove, data },
			[KEYS.LEFT]: {
				callback: events.onRequestFocusOnPreviousPill,
				data: { ...data, direction: 'previous' },
			},
			[KEYS.RIGHT]: {
				callback: events.onRequestFocusOnNextPill,
				data: { ...data, direction: 'next' },
			},
		},
	});
};

const handleClickRemove = <D extends object>(
	event: React.MouseEvent,
	{ events, data }: { events: PillEvents<D>; data?: D }
) => {
	EventUtil.trap(event);
	events.onRequestRemove?.(event, data);
};

const noEvents = {};

const Pill = <D extends object = object>({
	assistiveText = defaultProps.assistiveText,
	labels = defaultProps.labels,
	events = noEvents,
	avatar,
	bare,
	hasError,
	tabIndex,
	icon,
	eventData,
	requestFocus,
	active,
}: PillProps<D>) => {
	const mergedAssistiveText = assign(
		{},
		defaultProps.assistiveText,
		assistiveText
	);
	const mergedLabels = assign({}, defaultProps.labels, labels);

	return (
		<SLDSPill
			avatar={avatar}
			bare={bare}
			hasError={hasError}
			tabIndex={tabIndex || '0'}
			icon={icon}
			variant="option"
			labels={mergedLabels}
			assistiveText={{
				remove: mergedAssistiveText.remove,
			}}
			aria-selected="true"
			onBlur={events.onBlur}
			onClick={
				typeof events.onClick === 'function'
					? (event: React.MouseEvent) => {
							if (events.onClick) {
								events.onClick(event, {
									...eventData,
								});
							}
						}
					: null
			}
			onFocus={(event: React.FocusEvent) => {
				if (events.onFocus) {
					events.onFocus(event, {
						...eventData,
					});
				}
			}}
			onRemove={(event: React.MouseEvent) => {
				EventUtil.trap(event);
				handleClickRemove(event, {
					events,
					data: eventData,
				});
			}}
			onKeyDown={(event: React.KeyboardEvent) => {
				handleKeyDown(event, {
					events,
					data: eventData,
				});
			}}
			ref={(component: PillRef | null) => {
				if (requestFocus && active) {
					events.onRequestFocus?.(undefined, { ref: component });
				}
			}}
		/>
	);
};

Pill.displayName = 'Pill';

export default Pill;
