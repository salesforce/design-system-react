/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import React, {
	type ReactNode,
	type CSSProperties,
	type MouseEvent,
	type KeyboardEvent,
	type FocusEvent,
} from 'react';

import classNames from 'classnames';

import Avatar from '../../avatar';
import Icon from '../../icon';
import Pill from '../../utilities/private/pill';
import type { PillRef } from '../../pill';

import type { IconCategory, ClassNameValue } from '../../../types/common';

import isReactComponent from '../../../utilities/is-react-component';

export interface SelectedListBoxOption {
	id: string;
	label?: ReactNode | string;
	title?: string;
	icon?: ReactNode | { category?: IconCategory; name?: string; title?: string };
	avatar?:
		| ReactNode
		| { imgSrc?: string; title?: string; variant?: 'user' | 'entity' };
	bare?: boolean;
	error?: boolean;
}

export interface SelectedListBoxLabels {
	removePillTitle?: string;
	selectedListboxLabel?: string;
}

/** `data` of the callbacks that report one pill. */
export interface SelectedListBoxPillData<
	O extends SelectedListBoxOption = SelectedListBoxOption,
> {
	index: number;
	option: O;
}

export interface SelectedListBoxProps<
	O extends SelectedListBoxOption = SelectedListBoxOption,
> {
	activeOption?: O;
	activeOptionIndex?: number;
	assistiveText?: {
		removePill?: string;
		selectedListboxLabel?: string;
	};
	className?: ClassNameValue;
	containerRole?: string;
	containerAriaOrientation?: React.AriaAttributes['aria-orientation'] | null;
	listboxRole?: string;
	listboxAriaOrientation?: React.AriaAttributes['aria-orientation'] | null;
	events: {
		onBlurPill?: (event: FocusEvent) => void;
		/** `event` is `undefined` when Enter activates the pill. */
		onClickPill?: (
			event: MouseEvent | undefined,
			data: SelectedListBoxPillData<O>
		) => void;
		onPillFocus?: (event: FocusEvent, data: SelectedListBoxPillData<O>) => void;
		onRequestFocus?: (event: undefined, data: { ref: PillRef | null }) => void;
		onRequestFocusOnNextPill?: (
			event: KeyboardEvent,
			data: { option?: O; direction: 'next' }
		) => void;
		onRequestFocusOnPreviousPill?: (
			event: KeyboardEvent,
			data: { option?: O; direction: 'previous' }
		) => void;
		onRequestRemove?: (
			event: MouseEvent | KeyboardEvent,
			data: SelectedListBoxPillData<O>
		) => void;
	};
	id: string;
	isBare?: boolean;
	isInline?: boolean;
	isPillContainer?: boolean;
	labels?: SelectedListBoxLabels;
	listboxHasFocus?: boolean;
	/**
	 * When `true`, the owning listbox element is marked `aria-multiselectable`.
	 * Required so that a listbox containing more than one `aria-selected` pill
	 * exposes consistent selection semantics to assistive technology.
	 */
	multiselectable?: boolean;
	renderAtSelectionLength?: number;
	/** Called with the container `div`. */
	selectedListboxRef?: (ref: HTMLDivElement | null) => void;
	selection?: O[];
	style?: CSSProperties;
	variant?: string;
}

// `label` may be JSX, which is not usable as a `title` attribute.
const getLabelText = (option: SelectedListBoxOption): string | undefined =>
	typeof option.label === 'string' ? option.label : undefined;

type AvatarData = {
	imgSrc?: string;
	title?: string;
	variant?: 'user' | 'entity';
};
type IconData = { category?: IconCategory; name?: string; title?: string };

/**
 * Existing behavior: an option can pass a DOM node as its `icon` or `avatar`.
 * React cannot render a DOM node and throws, which this keeps.
 */
const domNodeAsChild = (node: HTMLElement): ReactNode =>
	// eslint-disable-next-line @typescript-eslint/consistent-type-assertions -- existing bug: a DOM node is not a React child, so React throws; returning it keeps that behavior
	node as unknown as ReactNode;

/** An object that is not an element or a DOM node, read as icon or avatar data. */
const isDataObject = (value: unknown): value is object =>
	typeof value === 'object' &&
	value !== null &&
	!isReactComponent(value) &&
	!(value instanceof HTMLElement);

const isIconData = (value: unknown): value is IconData =>
	isDataObject(value) && 'category' in value && 'name' in value;

const getAvatar = (option: SelectedListBoxOption): ReactNode => {
	const avatarObject = option.avatar;
	let avatar: ReactNode = null;

	if (avatarObject) {
		if (isReactComponent(avatarObject)) {
			avatar = avatarObject;
		} else if (avatarObject instanceof HTMLElement) {
			avatar = domNodeAsChild(avatarObject);
		} else if (isDataObject(avatarObject) && 'imgSrc' in avatarObject) {
			const avatarData: AvatarData = avatarObject;
			if (avatarData.imgSrc) {
				avatar = (
					<Avatar
						imgSrc={avatarData.imgSrc}
						title={avatarData.title || getLabelText(option)}
						variant={avatarData.variant || 'user'}
					/>
				);
			}
		}
	}

	return avatar;
};

const getIcon = (option: SelectedListBoxOption): ReactNode => {
	const iconObject = option?.icon || null;
	let icon: ReactNode = null;

	if (iconObject) {
		if (isReactComponent(iconObject)) {
			icon = iconObject;
		} else if (iconObject instanceof HTMLElement) {
			icon = domNodeAsChild(iconObject);
		} else if (isIconData(iconObject)) {
			const iconData = iconObject;
			if (iconData.category && iconData.name) {
				icon = (
					<Icon
						category={iconData.category}
						name={iconData.name}
						title={iconData.title || getLabelText(option)}
					/>
				);
			}
		}
	}

	return icon;
};

const SelectedListBox = <
	O extends SelectedListBoxOption = SelectedListBoxOption,
>({
	listboxAriaOrientation = 'horizontal',
	listboxRole = 'listbox',
	renderAtSelectionLength = 1,
	selection = [],
	isPillContainer,
	className,
	id,
	selectedListboxRef,
	style,
	containerRole,
	containerAriaOrientation,
	isInline,
	assistiveText,
	activeOptionIndex,
	listboxHasFocus,
	isBare,
	events,
	labels,
	multiselectable,
}: SelectedListBoxProps<O>) =>
	selection.length >= renderAtSelectionLength ? (
		<div // eslint-disable-line jsx-a11y/role-supports-aria-props
			className={
				classNames(
					{
						'slds-pill_container': isPillContainer,
					},
					className
				) || undefined
			}
			id={id}
			ref={(ref) => {
				if (selectedListboxRef) {
					selectedListboxRef(ref);
				}
			}}
			style={style}
			// Remove role and aria-orientation after slds-has-inline-listbox is deprecated in Combobox
			role={containerRole}
			aria-multiselectable={
				multiselectable && containerRole === 'listbox' ? true : undefined
			}
			aria-orientation={containerAriaOrientation ?? undefined}
		>
			<ul
				className={classNames('slds-listbox', {
					'slds-listbox_inline': isInline,
					'slds-listbox_horizontal': !isInline,
					'slds-p-top_xxx-small': !isInline,
				})}
				aria-label={assistiveText?.selectedListboxLabel}
				role={listboxRole}
				aria-multiselectable={
					multiselectable && listboxRole === 'listbox' ? true : undefined
				}
				aria-orientation={listboxAriaOrientation ?? undefined}
			>
				{selection.map((option, renderIndex) => {
					const hasTabIndex = renderIndex === activeOptionIndex;
					const icon = getIcon(option);
					const avatar = !icon ? getAvatar(option) : null;

					return (
						<li
							role="presentation"
							className="slds-listbox__item"
							key={`${id}-list-item-${option.id}`}
						>
							<Pill
								active={hasTabIndex && listboxHasFocus}
								assistiveText={{
									remove: assistiveText?.removePill,
								}}
								avatar={avatar}
								bare={option.bare || isBare}
								events={{
									onBlur: events.onBlurPill,
									onClick:
										typeof events.onClickPill === 'function'
											? (event) => {
													events.onClickPill?.(event, {
														option,
														index: renderIndex,
													});
												}
											: undefined,
									onFocus: (event) => {
										events.onPillFocus?.(event, {
											option,
											index: renderIndex,
										});
									},
									onRequestFocusOnNextPill: events.onRequestFocusOnNextPill,
									onRequestFocusOnPreviousPill:
										events.onRequestFocusOnPreviousPill,
									onRequestRemove: (event) => {
										events.onRequestRemove?.(event, {
											option,
											index: renderIndex,
										});
									},
									onRequestFocus: events.onRequestFocus,
								}}
								eventData={{ option }}
								hasError={option.error}
								icon={icon}
								labels={{
									label: option.label,
									title: option.title ?? getLabelText(option),
									removeTitle: labels?.removePillTitle,
								}}
								requestFocus={listboxHasFocus}
								tabIndex={hasTabIndex ? 0 : -1}
							/>
						</li>
					);
				})}
			</ul>
		</div>
	) : null;

SelectedListBox.displayName = 'SelectedListBox';

export default SelectedListBox;
