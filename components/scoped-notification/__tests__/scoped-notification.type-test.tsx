/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// Type-level regression tests, checked by `npm run typecheck`. Each
// `@ts-expect-error` fails the build if the line below it stops erroring.

import ScopedNotification from '../index';
import Icon from '../../icon';

export const custom = (
	<ScopedNotification icon={<Icon category="utility" name="announcement" />}>
		Heads up
	</ScopedNotification>
);

export const removedIconName = (
	// @ts-expect-error 11.0.0 removed `iconName`; pass an `Icon` element to `icon`
	<ScopedNotification iconName="announcement">Heads up</ScopedNotification>
);
