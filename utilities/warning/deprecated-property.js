/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

/* eslint-disable import/no-mutable-exports */

// This function will deliver an error message to the browser console about the removal of a property.
import warning from 'warning';
import { createWarnedMap } from './warned-registry';
import { REMOVAL_VERSION } from './removal-version';

let deprecated = function deprecatedFunction() {};

if (process.env.NODE_ENV !== 'production') {
	const hasWarned = createWarnedMap();

	deprecated = function deprecatedFunction(
		control,
		propValue,
		oldProp,
		newProp,
		comment,
		silenceDeprecatedPropertyWarning,
		{ removalVersion = REMOVAL_VERSION } = {} // release that removes the prop
	) {
		const additionalComment = comment ? ` ${comment}` : '';
		const newProperty = newProp ? `Use \`${newProp}\`` : '';
		const newPropertySentence = newProp ? ` ${newProperty} instead.` : '';
		if (!silenceDeprecatedPropertyWarning && !hasWarned[control + oldProp]) {
			/* eslint-disable max-len */
			warning(
				propValue === undefined,
				`[Design System React] \`${oldProp}\` will be removed from ${control} in ${removalVersion}.${newPropertySentence}${additionalComment}`
			);
			/* eslint-enable max-len */
			hasWarned[control + oldProp] = propValue !== undefined;
		}
	};
}

export default deprecated;
