/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// Implements the [Welcome Mat InfoBadge design pattern](https://lightningdesignsystem.com/components/welcome-mat/) in React.
// Based on SLDS v2.4.0
import React, { useEffect, useState, type ReactNode } from 'react';
import classNames from 'classnames';
import Icon from '../icon';

import { WELCOME_MAT_BADGE } from '../../utilities/constants';
import generateId from '../../utilities/generate-id';
import checkProps from './check-props';
import componentDoc from './component.json';
import type { ClassNameValue } from '../../types/common';

const displayName = WELCOME_MAT_BADGE;

// SLDS 2 only sizes and positions the complete check inside a tile, so the
// badge's check needs the geometry SLDS 1 applied to every welcome mat check.
// Visibility still comes from `.slds-welcome-mat__info-progress_complete`.
const completeCheckStyle: React.CSSProperties = {
	position: 'absolute',
	height: '1.25rem',
	width: '1.25rem',
	padding: '0.25rem',
	borderRadius: '1.25rem',
	lineHeight: 0,
	background: 'var(--slds-g-color-success-1, #3ba755)',
};

export interface WelcomeMatInfoBadgeProps {
	/**
	 *  **Assistive text for accessibility.**
	 * * `completed` : For users of assistive technology, assistive text for completed icon.
	 * * `image` : Alt text for the badge `image`. Defaults to `''` (decorative).
	 */
	assistiveText?: {
		/** Label of the completed icon. Defaults to `'Completed'`. */
		completed?: string;
		/** Alt text of the badge `image`. Defaults to `''` (decorative). */
		image?: string;
	};
	/**
	 * Content rendered inside the badge container.
	 */
	children?: ReactNode;
	/**
	 * Actions shown when the trail is complete (`isComplete` is true)
	 */
	completeActions?: ReactNode;
	/**
	 * CSS class names to be added to the container element. `array`, `object`, or `string` are accepted.
	 */
	className?: ClassNameValue;
	/**
	 * HTML id for component.
	 */
	id?: string;
	/**
	 * Icon for the tile
	 */
	image?: string;
	/**
	 * Whether the trail is completed
	 */
	isComplete?: boolean;
	/** @deprecated Use `completeActions` instead. */
	onCompleteRenderActions?: () => ReactNode;
}

/**
 * InfoBadge component item represents a tile in a Welcome Mat
 */
function InfoBadge(props: WelcomeMatInfoBadgeProps): React.ReactElement {
	const {
		assistiveText,
		children,
		className,
		completeActions,
		id,
		image,
		isComplete = false,
		onCompleteRenderActions,
	} = props;
	const [generatedId] = useState(generateId);

	useEffect(() => {
		checkProps(WELCOME_MAT_BADGE, { ...props }, componentDoc);
	});

	return (
		<div id={id || generatedId} className={classNames(className) || undefined}>
			<div className="slds-welcome-mat__info-badge-container">
				<img
					className="slds-welcome-mat__info-badge"
					src={image}
					width="50"
					height="50"
					alt={assistiveText?.image ?? ''}
				/>
				{isComplete ? (
					<Icon
						category="action"
						name="check"
						assistiveText={{ label: assistiveText?.completed || 'Completed' }}
						containerStyle={completeCheckStyle}
						size="xx-small"
					/>
				) : null}
			</div>
			{children}
			{isComplete ? (completeActions ?? onCompleteRenderActions?.()) : null}
		</div>
	);
}

InfoBadge.displayName = displayName;

export default InfoBadge;
