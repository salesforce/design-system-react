/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */
/* eslint-disable import/no-mutable-exports */

import sunsetProperty from '../../utilities/warning/sunset-property';
import getComponentDocFn from '../../utilities/get-component-doc';

let checkProps = function checkPropsFunction() {};

if (process.env.NODE_ENV !== 'production') {
	checkProps = function checkPropsFunction(COMPONENT, props, jsonDoc) {
		const createDocUrl = getComponentDocFn(jsonDoc);
		const labels = props.labels || {};

		sunsetProperty(
			COMPONENT,
			labels.timeLeftUnit,
			'labels.timeLeftUnit',
			`Use \`labels.timeLeftAfter\` instead, with the complete text after the amount, including the unit (e.g. \`days left in trial\`). ${createDocUrl('labels')}`
		);
		sunsetProperty(
			COMPONENT,
			labels.timeLeftUnitAfter,
			'labels.timeLeftUnitAfter',
			`Use \`labels.timeLeftAfter\` instead, with the complete text after the amount, including the unit. ${createDocUrl('labels')}`
		);
		sunsetProperty(
			COMPONENT,
			props.onRenderActions,
			'onRenderActions',
			`Use \`actions\` instead. ${createDocUrl('actions')}`
		);
	};
}

export default checkProps;
