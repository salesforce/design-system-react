/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// Implements the [Visual Picker Link design pattern](https://lightningdesignsystem.com/components/visual-picker/) in React.
// Based on SLDS v2.4.5
import { forwardRef, useEffect, type ReactNode } from 'react';
import classNames from 'classnames';

import { VISUAL_PICKER_LINK } from '../../utilities/constants';
import checkProps from './check-props';
import type { ClassNameValue } from '../../types/common';

export interface VisualPickerLinkProps {
	/**
	 * HTML id for component.
	 */
	id?: string;
	/**
	 * CSS classes to be added to tag with `.slds-form-element`. Uses `classNames` [API](https://github.com/JedWatson/classnames).
	 */
	className?: ClassNameValue;
	/**
	 * URL for the Link (required: without it the `<a>` is not a link)
	 */
	href: string;
	/**
	 * Icon node for the Link
	 */
	icon?: ReactNode;
	/**
	 * Title for the Link
	 */
	title?: string;
	/**
	 * Description for the Link
	 */
	description?: string;
}

/**
 * Visual Picker Link Component. A `ref` gets the `<a>`.
 */
const VisualPickerLink = forwardRef<HTMLAnchorElement, VisualPickerLinkProps>(
	(props, ref) => {
		const { className, description, href, icon, id, title } = props;

		useEffect(() => {
			checkProps(VISUAL_PICKER_LINK, { href });
		}, [href]);

		return (
			<a
				ref={ref}
				href={href}
				id={id}
				className={classNames(
					'slds-box',
					'slds-box_link',
					'slds-theme_default',
					'slds-box_x-small',
					'slds-media',
					'slds-visual-picker_vertical',
					className as string
				)}
			>
				<div className="slds-media__figure slds-media__figure_fixed-width slds-align_absolute-center slds-m-left_xx-small">
					{icon}
				</div>
				<div className="slds-media__body slds-border_left slds-p-around_small">
					<h2 className="slds-truncate slds-text-heading_small" title={title}>
						{title}
					</h2>
					<p className="slds-m-top_small">{description}</p>
				</div>
			</a>
		);
	}
);

VisualPickerLink.displayName = VISUAL_PICKER_LINK;

export default VisualPickerLink;
