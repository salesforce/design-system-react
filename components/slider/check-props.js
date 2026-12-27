/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */
/* eslint-disable import/no-mutable-exports */

import onlyOneOfProperties from '../../utilities/warning/only-one-of-properties';
import requiredProperty from '../../utilities/warning/required-property';
import sunsetProperty from '../../utilities/warning/sunset-property';
import getComponentDocFn from '../../utilities/get-component-doc';

let checkProps = function checkPropsFunction() {};

if (process.env.NODE_ENV !== 'production') {
	checkProps = function checkPropsFunction(COMPONENT, props, jsonDoc) {
		const createDocUrl = getComponentDocFn(jsonDoc);

		sunsetProperty(
			COMPONENT,
			props.defaultValue !== undefined,
			'defaultValue',
			'Slider is controlled: pass `value` and update it in `onChange`.'
		);

		requiredProperty(
			COMPONENT,
			props.onChange !== undefined || !!props.disabled,
			'onChange',
			`Slider is controlled: without \`onChange\`, the thumb won't move. Update \`value\` from \`data.value\` in \`onChange\`, or set \`disabled\`. ${createDocUrl(
				'onChange'
			)}`
		);

		sunsetProperty(
			COMPONENT,
			props.classNameContainer,
			'classNameContainer',
			`Use \`className\` instead. It lands on the same element. ${createDocUrl('className')}`
		);
		sunsetProperty(
			COMPONENT,
			props.errorText,
			'errorText',
			`Use \`labels.error\` and \`hasError\` instead. ${createDocUrl('labels')}`
		);
		sunsetProperty(
			COMPONENT,
			props.label,
			'label',
			`Use \`labels.label\` instead. ${createDocUrl('labels')}`
		);
		onlyOneOfProperties(
			COMPONENT,
			{
				'labels.label': props.labels?.label,
				'assistiveText.label': props.assistiveText?.label,
			},
			createDocUrl()
		);
	};
}

export default checkProps;
