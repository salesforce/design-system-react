/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */
/* eslint-disable import/no-mutable-exports */

import React from 'react';

import isTriggerTabbable from '../../utilities/warning/is-trigger-tabbable';
import sunsetProperty from '../../utilities/warning/sunset-property';
import getComponentDocFn from '../../utilities/get-component-doc';

let checkProps = function checkPropsFunction() {};

if (process.env.NODE_ENV !== 'production') {
	checkProps = function checkPropsFunction(COMPONENT, props, jsonDoc) {
		const createDocUrl = getComponentDocFn(jsonDoc);

		sunsetProperty(
			COMPONENT,
			props.children !== undefined &&
				React.Children.count(props.children) !== 0,
			'children',
			`Pass the trigger as \`trigger\`: an element, whose props ${COMPONENT} merges with its own, or a function that receives ${COMPONENT}'s trigger props. ${createDocUrl('trigger')}`
		);

		// A function trigger decides its own element, so only elements are checked
		if (props.variant === 'base' && React.isValidElement(props.trigger)) {
			isTriggerTabbable(
				COMPONENT,
				props.trigger,
				createDocUrl(),
				props.silenceTriggerTabbableWarning
			);
		}
	};
}

export default checkProps;
