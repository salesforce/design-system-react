/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */
/* eslint-disable import/no-mutable-exports */

import sunsetProperty from '../../utilities/warning/sunset-property';
import getComponentDocFn from '../../utilities/get-component-doc';

let checkProps = function checkPropsFunction() {};

if (process.env.NODE_ENV !== 'production') {
	checkProps = function checkPropsFunction(COMPONENT, props = {}, jsonDoc) {
		const createDocUrl = getComponentDocFn(jsonDoc);

		sunsetProperty(
			COMPONENT,
			props.containerClassName,
			'containerClassName',
			`Use \`className\` instead. ${createDocUrl('className')}`
		);
		sunsetProperty(
			COMPONENT,
			props.containerStyle,
			'containerStyle',
			`Use \`style\` instead. ${createDocUrl('style')}`
		);
		sunsetProperty(
			COMPONENT,
			props.isInline,
			'isInline',
			`Use \`placement="inline"\` instead. ${createDocUrl('placement')}`
		);
		sunsetProperty(
			COMPONENT,
			props.isInput,
			'isInput',
			`Use \`placement="input"\` instead. ${createDocUrl('placement')}`
		);
	};
}

export default checkProps;
