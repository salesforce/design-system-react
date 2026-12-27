/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// Type-level regression tests, checked by `npm run typecheck`. Each
// `@ts-expect-error` fails the build if the line below it stops erroring.

import Tooltip from '../index';
import Button from '../../button';

export const trigger = (
	<Tooltip content="Help" trigger={<Button label="Trigger" />} />
);

export const removedChildrenTrigger = (
	// @ts-expect-error 11.0.0 removed the trigger as `children`; use `trigger`
	<Tooltip content="Help">
		<Button label="Trigger" />
	</Tooltip>
);
