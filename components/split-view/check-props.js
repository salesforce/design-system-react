/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */
/* eslint-disable import/no-mutable-exports */

import sunsetProperty from '../../utilities/warning/sunset-property';
import getComponentDocFn from '../../utilities/get-component-doc';

let checkProps = function checkPropsFunction() {};

if (process.env.NODE_ENV !== 'production') {
	checkProps = function checkPropsFunction(COMPONENT, props = {}, jsonDoc) {
		const createDocUrl = getComponentDocFn(jsonDoc);
		const events = props.events || {};
		const assistiveText = props.assistiveText || {};

		sunsetProperty(
			COMPONENT,
			events.onOpen,
			'events.onOpen',
			`Use \`events.onToggle\` instead: it is called with \`(event, { isOpen })\`. ${createDocUrl('events')}`
		);
		sunsetProperty(
			COMPONENT,
			events.onClose,
			'events.onClose',
			`Use \`events.onToggle\` instead: it is called with \`(event, { isOpen })\`. ${createDocUrl('events')}`
		);
		sunsetProperty(
			COMPONENT,
			assistiveText.toggleButtonOpen,
			'assistiveText.toggleButtonOpen',
			`Use \`assistiveText.closeToggle\` instead: it is the text shown while open. ${createDocUrl('assistiveText')}`
		);
		sunsetProperty(
			COMPONENT,
			assistiveText.toggleButtonClose,
			'assistiveText.toggleButtonClose',
			`Use \`assistiveText.openToggle\` instead: it is the text shown while closed. ${createDocUrl('assistiveText')}`
		);
	};
}

export default checkProps;
