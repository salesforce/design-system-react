/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */
/* eslint-disable import/no-mutable-exports */

import requiredProperty from '../../utilities/warning/required-property';
import sunsetProperty from '../../utilities/warning/sunset-property';
import getComponentDocFn from '../../utilities/get-component-doc';

let checkProps = function checkPropsFunction() {};

if (process.env.NODE_ENV !== 'production') {
	checkProps = function checkPropsFunction(COMPONENT, props) {
		sunsetProperty(
			COMPONENT,
			props.variant,
			'variant',
			'There is no background shade variant. Vertical Navigation uses a default shade, so remove `variant`.'
		);
	};
}

// Controlled-selection checks.
export let checkRequiredProps = function checkRequiredPropsFunction() {};

if (process.env.NODE_ENV !== 'production') {
	checkRequiredProps = function checkRequiredPropsFunction(
		COMPONENT,
		props,
		jsonDoc
	) {
		const createDocUrl = getComponentDocFn(jsonDoc);

		requiredProperty(
			COMPONENT,
			props.selectedId !== undefined,
			'selectedId',
			`VerticalNavigation is controlled and no longer selects the first item by default: pass \`selectedId\` (or \`null\` for no selection) and update it in \`onSelect\`. ${createDocUrl('selectedId')}`
		);
	};
}

export default checkProps;
