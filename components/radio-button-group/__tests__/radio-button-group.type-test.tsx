/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// Type-level regression tests, checked by `npm run typecheck`. Each
// `@ts-expect-error` fails the build if the line below it stops erroring.

import RadioButtonGroup from '../index';
import Radio from '../radio';

export const controlled = (
	<RadioButtonGroup onChange={() => {}} value="a">
		{null}
	</RadioButtonGroup>
);

export const missingOnChange = (
	// @ts-expect-error `onChange` is required unless `disabled` is set
	<RadioButtonGroup value="a">{null}</RadioButtonGroup>
);

export const disabledWithoutOnChange = (
	<RadioButtonGroup disabled value="a">
		{null}
	</RadioButtonGroup>
);

export const removedChildChecked = (
	<RadioButtonGroup value="a" onChange={() => {}}>
		{/* @ts-expect-error 11.0.0 removed `checked` on a group child; pass `value` to the group */}
		<Radio value="a" checked variant="button-group" labels={{ label: 'A' }} />
	</RadioButtonGroup>
);
