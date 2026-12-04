/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

/* eslint-disable import/no-mutable-exports */

// Warns once, in development, that a package export is deprecated.
import lowPriorityWarning from './low-priority-warning';
import { createWarnedMap } from './warned-registry';

let exportIsDeprecated: (name: string, comment: string) => void =
	function exportIsDeprecatedFunction() {};

if (process.env.NODE_ENV !== 'production') {
	const hasWarned = createWarnedMap();

	exportIsDeprecated = function exportIsDeprecatedFunction(name, comment) {
		if (!hasWarned[name]) {
			lowPriorityWarning(
				false,
				`[Design System React] The \`${name}\` export is deprecated. ${comment}`
			);
			hasWarned[name] = true;
		}
	};
}

export default exportIsDeprecated;
