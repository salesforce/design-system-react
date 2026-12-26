/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */
/* eslint-disable import/no-mutable-exports */

import sunsetProperty from '../../utilities/warning/sunset-property';
import getComponentDocFn from '../../utilities/get-component-doc';

let checkProps = function checkPropsFunction() {};

if (process.env.NODE_ENV !== 'production') {
	checkProps = function checkPropsFunction(COMPONENT, props, jsonDoc) {
		const createDocUrl = getComponentDocFn(jsonDoc);

		sunsetProperty(
			COMPONENT,
			props.onRenderInfoActions,
			'onRenderInfoActions',
			`Use \`infoActions\` instead. ${createDocUrl('infoActions')}`
		);
		sunsetProperty(
			COMPONENT,
			props.onCompleteRenderActions,
			'onCompleteRenderActions',
			`Use \`completeActions\` instead. ${createDocUrl('completeActions')}`
		);
	};
}

export default checkProps;
