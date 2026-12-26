/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */
/* eslint-disable import/no-mutable-exports */
/* eslint-disable max-len */

import getComponentDocFn from '../../utilities/get-component-doc';
import sunsetProperty from '../../utilities/warning/sunset-property';

let checkProps = function checkPropsFunction() {};

// v11 removals. Exported separately
// from the unused default `checkProps`.
export let checkDeprecatedProps = function checkDeprecatedPropsFunction() {};

if (process.env.NODE_ENV !== 'production') {
	checkDeprecatedProps = function checkDeprecatedPropsFunction(
		COMPONENT,
		props,
		jsonDoc
	) {
		const createDocUrl = getComponentDocFn(jsonDoc);

		sunsetProperty(
			COMPONENT,
			props.defaultChecked,
			'defaultChecked',
			'Radio is controlled: pass `checked` and update it in `onChange`, or pass `value` to the RadioGroup/RadioButtonGroup.'
		);

		sunsetProperty(
			COMPONENT,
			props.label,
			'label',
			`Use \`labels.label\` instead. ${createDocUrl('labels')}`
		);

		sunsetProperty(
			COMPONENT,
			props.requestFocus,
			'requestFocus',
			`Focus the radio through \`refs.input\` instead: keep the \`<input>\` it receives and call \`.focus()\`. ${createDocUrl(
				'refs'
			)}`
		);

		sunsetProperty(
			COMPONENT,
			props.onRequestFocus,
			'onRequestFocus',
			`Focus the radio through \`refs.input\` instead. ${createDocUrl('refs')}`
		);

		sunsetProperty(
			COMPONENT,
			props.onRenderVisualPicker,
			'onRenderVisualPicker',
			`Use \`visualPickerFigure\` instead. ${createDocUrl('visualPickerFigure')}`
		);
		sunsetProperty(
			COMPONENT,
			props.onRenderVisualPickerSelected,
			'onRenderVisualPickerSelected',
			`Use \`visualPickerFigureSelected\` instead. ${createDocUrl('visualPickerFigureSelected')}`
		);
		sunsetProperty(
			COMPONENT,
			props.onRenderVisualPickerNotSelected,
			'onRenderVisualPickerNotSelected',
			`Use \`visualPickerFigureNotSelected\` instead. ${createDocUrl('visualPickerFigureNotSelected')}`
		);
	};
}

export default checkProps;
