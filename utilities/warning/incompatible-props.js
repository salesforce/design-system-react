/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

/* eslint-disable import/no-mutable-exports */

// This function will deliver an error message to the browser console when all of the props passed in are undefined (falsey).
import warning from 'warning';
import { createWarnedMap } from './warned-registry';

let incompatibleProps = function incompatiblePropsFunction() {};

if (process.env.NODE_ENV !== 'production') {
	// Warn once per message, like the other prop warnings. Components check
	// props in an effect, which StrictMode runs two times on mount.
	const hasWarned = createWarnedMap();

	incompatibleProps = function incompatiblePropsFunction(
		control,
		props,
		propOneName,
		propOneValues,
		propTwoName,
		propTwoValues,
		comment
	) {
		let checkPassed = true;

		if (props[propOneName] && props[propTwoName]) {
			const propOneConditionMet = propOneValues
				? propOneValues.includes(props[propOneName])
				: true;
			const propTwoConditionMet = propTwoValues
				? propTwoValues.includes(props[propTwoName])
				: true;

			checkPassed = !(propOneConditionMet && propTwoConditionMet);
		}

		if (!checkPassed) {
			const additionalComment = comment ? ` ${comment}` : '';
			const incompatibleValueOne = propOneValues
				? ` of value \`${props[propOneName]}\``
				: '';
			const incompatibleValueTwo = propTwoValues
				? ` of value \`${props[propTwoName]}\``
				: '';

			/* eslint-disable max-len */
			const message = `[Design System React] ${control} should not be passed prop \`${propOneName}\`${incompatibleValueOne} along with prop \`${propTwoName}\`${incompatibleValueTwo} as they are incompatible.${additionalComment}`;
			/* eslint-enable max-len */
			if (!hasWarned[message]) {
				warning(false, message);
				hasWarned[message] = true;
			}
		}
	};
}

export default incompatibleProps;
