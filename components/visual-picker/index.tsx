/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import React, { useId, type ReactNode } from 'react';
import classNames from 'classnames';
import { VISUAL_PICKER } from '../../utilities/constants';
import cloneWithDefaults from '../../utilities/clone-with-defaults';
import { getElementProp } from '../../utilities/element-prop';
import type { ChildrenOf } from '../../types/common';
import type { CheckboxProps } from '../checkbox';
import type { RadioProps } from '../radio';
import type { VisualPickerLinkProps } from './link';

/**
 * Visual picker size options
 */
export type VisualPickerSize = 'medium' | 'large';

interface VisualPickerOptionsProps {
	/**
	 * `Checkbox` or `Radio` elements. Each option gets `variant: 'visual-picker'`, a shared `name`,
	 * and the picker's `coverable`, `size` and `vertical`, unless the option sets them itself.
	 */
	children?: ChildrenOf<CheckboxProps | RadioProps>;
	/** CSS classes for the `fieldset` */
	className?: string | string[] | Record<string, boolean>;
	/** Whether items are coverable on selection */
	coverable?: boolean;
	/** HTML id */
	id?: string;
	/** Label for the visual picker */
	label?: string;
	/** Whether the picker has links as children */
	links?: false;
	/** Size of the picker */
	size?: VisualPickerSize;
	/** Whether layout is vertical */
	vertical?: boolean;
}

/**
 * A picker of `VisualPickerLink` elements. It renders a bare container with no
 * `fieldset`, legend, `id` or class, so none of the options props apply.
 */
interface VisualPickerLinksProps {
	/** `VisualPickerLink` elements */
	children?: ChildrenOf<VisualPickerLinkProps>;
	/** Whether the picker has links as children */
	links: true;
	className?: never;
	coverable?: never;
	id?: never;
	label?: never;
	size?: never;
	vertical?: never;
}

/**
 * Props for the VisualPicker component: a union on `links`, because the links
 * picker renders a different, bare container.
 */
export type VisualPickerProps =
	VisualPickerOptionsProps | VisualPickerLinksProps;

/**
 * Visual Picker allows users to select an option from a set of visual choices.
 */
const VisualPicker = (props: VisualPickerProps): React.ReactElement => {
	const generatedId = useId();

	if (props.links) {
		return <div className="slds-form-element__control">{props.children}</div>;
	}

	const {
		children,
		className,
		coverable,
		id: propId,
		label,
		size = 'medium',
		vertical,
	} = props;
	const id = propId || generatedId;

	// Clone the picker props onto each real option element. When an option is a
	// `React.Fragment` (e.g. children grouped with `<>...</>`), the injected props
	// must NOT land on the Fragment — it only accepts `key`/`children` — so recurse
	// into its children instead.
	const decorateOption = (
		option: ReactNode,
		index: number | string
	): ReactNode => {
		if (!React.isValidElement<{ children?: ReactNode }>(option)) return option;

		if (option.type === React.Fragment) {
			return React.cloneElement(
				option,
				undefined,
				React.Children.map(option.props.children, (child, childIndex) =>
					decorateOption(child, `${index}-${childIndex}`)
				)
			);
		}

		return cloneWithDefaults(
			option,
			{},
			{
				coverable: getElementProp(option, 'coverable') ?? coverable,
				variant: getElementProp(option, 'variant') ?? 'visual-picker',
				name: getElementProp(option, 'name') ?? `${id}_options`,
				size: getElementProp(option, 'size') ?? size,
				vertical: getElementProp(option, 'vertical') ?? vertical,
			}
		);
	};

	const options = React.Children.map(children, (option, index) =>
		decorateOption(option, index)
	);

	return (
		<fieldset id={id} className={classNames('slds-form-element', className)}>
			<legend className="slds-form-element__legend slds-form-element__label">
				{label}
			</legend>
			<div className="slds-form-element__control">{options}</div>
		</fieldset>
	);
};

VisualPicker.displayName = VISUAL_PICKER;

export default VisualPicker;
