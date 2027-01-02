/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import React, { createContext, type ReactNode } from 'react';
import { DIRECTION_SETTINGS } from '../../utilities/constants';
import type { Direction } from '../../types/common';

export type { Direction };

/**
 * Props for the DirectionSettings component
 */
export interface DirectionSettingsProps {
	/**
	 * The text direction of the child components: `'ltr'` (left-to-right) or
	 * `'rtl'` (right-to-left).
	 * @default 'ltr'
	 */
	direction?: Direction;
	/** Child components that use the direction */
	children: ReactNode;
}

/**
 * Context for sharing the text direction across the component tree. With no
 * `DirectionSettings` above it, the direction is `'ltr'`. Components read it
 * with `useDirection` (`./private/use-direction`).
 */
export const DirectionSettingsContext = createContext<Direction>('ltr');

/**
 * The Direction Settings component sets the text direction for all child
 * components. Put it at the root of a right-to-left application:
 *
 * ```tsx
 * // <html dir="rtl">
 * <DirectionSettings direction="rtl">
 *   <App />
 * </DirectionSettings>
 * ```
 *
 * It controls the behavior that Design System React computes in JavaScript:
 * - The Left and Right arrow keys in the date picker calendar and the color
 *   picker swatches move the other way.
 * - Popups flip `left` and `right` alignment, and a popup in a portal gets
 *   `dir="rtl"` on its portal node.
 * - Icons load from the `symbols-rtl.svg` sprite when `IconSettings` uses
 *   `iconPath`.
 *
 * It does not change the layout. Set `dir="rtl"` on `<html>`, and load a
 * right-to-left build of the SLDS stylesheet (for example, one made with
 * rtlcss), because SLDS ships a left-to-right stylesheet only.
 *
 * To make one region of a page right-to-left, wrap that region in a nested
 * `DirectionSettings` and set `dir="rtl"` on its root element.
 *
 * The component does not read the `dir` attribute or the locale. If your
 * application gets its direction from a locale, compute `direction` and pass it.
 */
const DirectionSettings = ({
	direction = 'ltr',
	children,
}: DirectionSettingsProps): React.ReactElement => (
	<DirectionSettingsContext value={direction}>
		{children}
	</DirectionSettingsContext>
);

DirectionSettings.displayName = DIRECTION_SETTINGS;

export default DirectionSettings;
