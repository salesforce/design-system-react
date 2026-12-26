/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */
/* eslint-disable import/no-mutable-exports */

import oneOfRequiredProperty from '../../utilities/warning/one-of-required-property';
import onlyOneOfProperties from '../../utilities/warning/only-one-of-properties';
import requiredProperty from '../../utilities/warning/required-property';
import sunsetProperty from '../../utilities/warning/sunset-property';
import getComponentDocFn from '../../utilities/get-component-doc';

let checkProps = function checkPropsFunction() {};

if (process.env.NODE_ENV !== 'production') {
	checkProps = function checkPropsFunction(COMPONENT, props, jsonDoc) {
		const createDocUrl = getComponentDocFn(jsonDoc);
		const assistiveText = props.assistiveText || {};

		const headingProps = {
			'labels.heading': props.labels?.heading,
			'assistiveText.heading': assistiveText.heading,
		};
		oneOfRequiredProperty(COMPONENT, headingProps, createDocUrl());
		onlyOneOfProperties(COMPONENT, headingProps, createDocUrl());

		/* eslint-disable max-len */
		// Removed props are ignored
		sunsetProperty(
			COMPONENT,
			props.heading,
			'heading',
			`Use \`labels.heading\` instead. ${createDocUrl('labels')}`
		);
		sunsetProperty(
			COMPONENT,
			assistiveText.label,
			'assistiveText.label',
			`Use \`assistiveText.heading\` instead. ${createDocUrl('assistiveText')}`
		);
		sunsetProperty(
			COMPONENT,
			props.onClick,
			'onClick',
			`Use \`onSelect\` instead. It receives \`(event, { node, isSelected, selectedIds })\`, where \`isSelected\` is the requested selection state. ${createDocUrl('onSelect')}`
		);
		requiredProperty(
			COMPONENT,
			props.onSelect !== undefined,
			'onSelect',
			`Tree selection is controlled: without \`onSelect\`, selecting a node does nothing. Update \`selectedIds\` from \`data.selectedIds\` in \`onSelect\`. ${createDocUrl(
				'onSelect'
			)}`
		);
		sunsetProperty(
			COMPONENT,
			props.onExpandClick,
			'onExpandClick',
			`Use \`onRequestToggle\` instead. It receives \`(event, { node, isExpanded, expandedIds })\`, where \`isExpanded\` is the requested expansion state. Left arrow on a collapsed branch or item selects the parent through \`onSelect\`. ${createDocUrl('onRequestToggle')}`
		);
		// Selection is controlled data: Tree no longer falls back to `node.selected`
		sunsetProperty(
			COMPONENT,
			props.selectedIds === undefined ? true : undefined,
			'node.selected',
			`Pass \`selectedIds\` and update it from \`data.selectedIds\` in \`onSelect\`. Without \`selectedIds\`, nothing is selected. ${createDocUrl('selectedIds')}`
		);
		sunsetProperty(
			COMPONENT,
			props.listClassName,
			'listClassName',
			`Use \`classNameList\` instead. ${createDocUrl('classNameList')}`
		);
		sunsetProperty(
			COMPONENT,
			props.listStyle,
			'listStyle',
			`Use \`styleList\` instead. ${createDocUrl('styleList')}`
		);
		/* eslint-enable max-len */
	};
}

// The removed `node.selected` and `node.expanded` fields. Called whenever the visible nodes
// change, because consumers usually add the fields later, in their handlers.
export let checkRemovedNodeFields =
	function checkRemovedNodeFieldsFunction() {};

if (process.env.NODE_ENV !== 'production') {
	checkRemovedNodeFields = function checkRemovedNodeFieldsFunction(
		COMPONENT,
		{ hasSelectedField, hasExpandedField }
	) {
		/* eslint-disable max-len */
		sunsetProperty(
			COMPONENT,
			hasSelectedField ? true : undefined,
			'node.selected',
			'Tree ignores the `selected` field of each node. Pass `selectedIds` and update it from `data.selectedIds` in `onSelect`.'
		);
		sunsetProperty(
			COMPONENT,
			hasExpandedField ? true : undefined,
			'node.expanded',
			'Tree ignores the `expanded` field of each node. Pass `expandedIds` and update it from `data.expandedIds` in `onRequestToggle`, or pass `defaultExpandedIds` and let Tree manage expansion.'
		);
		/* eslint-enable max-len */
	};
}

export default checkProps;
