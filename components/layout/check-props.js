/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */
/* eslint-disable import/no-mutable-exports */

import warning from 'warning';
import { createWarnedMap } from '../../utilities/warning/warned-registry';
import normalizeFlexibility, {
	FLEXIBILITY_TOKENS,
} from './private/normalize-flexibility';

let checkProps = function checkPropsFunction(_COMPONENT, _props) {};

if (process.env.NODE_ENV !== 'production') {
	// One key per rule, so each message prints once per page load rather than on
	// every LayoutItem render. Tests clear it through `resetWarnings`.
	const hasWarned = createWarnedMap();

	const warnOnce = (key, condition, message) => {
		if (!condition && !hasWarned[key]) {
			hasWarned[key] = true;
			warning(false, message);
		}
	};

	checkProps = function checkPropsFunction(COMPONENT, props) {
		const flexibility = normalizeFlexibility(props.flexibility);

		warnOnce(
			`${COMPONENT}:auto-no-flex`,
			!(flexibility.includes('auto') && flexibility.includes('no-flex')),
			`[Design System React] ${COMPONENT}: \`flexibility\` cannot combine "auto" and "no-flex" — they are contradictory.`
		);

		const unknown = flexibility.filter(
			(token) => !FLEXIBILITY_TOKENS.includes(token)
		);
		warnOnce(
			`${COMPONENT}:unknown-token`,
			unknown.length === 0,
			`[Design System React] ${COMPONENT}: unknown \`flexibility\` token(s) ${unknown
				.map((token) => `"${token}"`)
				.join(
					', '
				)} are ignored. Valid tokens: ${FLEXIBILITY_TOKENS.join(', ')}.`
		);

		const hasDeviceSize =
			props.smallDeviceSize != null ||
			props.mediumDeviceSize != null ||
			props.largeDeviceSize != null;

		warnOnce(
			`${COMPONENT}:device-size`,
			!(hasDeviceSize && props.size == null),
			`[Design System React] ${COMPONENT}: a device size (\`smallDeviceSize\`/\`mediumDeviceSize\`/\`largeDeviceSize\`) requires \`size\` to also be set.`
		);
	};
}

export default checkProps;
