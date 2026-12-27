/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */
/* eslint-disable import/no-mutable-exports */

import sunsetProperty from '../../utilities/warning/sunset-property';
import getComponentDocFn from '../../utilities/get-component-doc';
import renderFunctionReturnContentsLackDisplayName from '../../utilities/warning/render-function-return-contents-lack-display-name';

import { PAGE_HEADER_CONTROL } from '../../utilities/constants';

let checkProps = function checkPropsFunction() {};

if (process.env.NODE_ENV !== 'production') {
	checkProps = function checkPropsFunction(COMPONENT, props, jsonDoc) {
		const createDocUrl = getComponentDocFn(jsonDoc);

		[
			['objectHome', 'object-home'],
			['recordHome', 'record-home'],
			['relatedList', 'related-list'],
		].forEach(([oldValue, newValue]) => {
			sunsetProperty(
				COMPONENT,
				props.variant === oldValue ? true : undefined,
				`variant="${oldValue}"`,
				`Use the kebab-case value \`variant="${newValue}"\` instead. ${createDocUrl('variant')}`
			);
		});

		sunsetProperty(
			COMPONENT,
			props.onRenderActions,
			'onRenderActions',
			`Use \`actions\` instead. ${createDocUrl('actions')}`
		);

		sunsetProperty(
			COMPONENT,
			props.onRenderControls,
			'onRenderControls',
			`Use \`controls\` instead. ${createDocUrl('controls')}`
		);

		if (props.actions) {
			renderFunctionReturnContentsLackDisplayName(
				COMPONENT,
				'actions',
				props.actions,
				[PAGE_HEADER_CONTROL],
				true
			);
		}

		if (props.controls) {
			renderFunctionReturnContentsLackDisplayName(
				COMPONENT,
				'controls',
				props.controls,
				[PAGE_HEADER_CONTROL],
				true
			);
		}
	};
}

export default checkProps;
