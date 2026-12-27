/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */
/* eslint-disable import/no-mutable-exports */

import deprecatedProperty from '../../utilities/warning/deprecated-property';
import deprecatedPropertyValue from '../../utilities/warning/deprecated-property-value';
import oneOfRequiredProperty from '../../utilities/warning/one-of-required-property';
import getComponentDocFn from '../../utilities/get-component-doc';
import sunsetProperty from '../../utilities/warning/sunset-property';
import { NEXT_MAJOR_VERSION } from '../../utilities/warning/removal-version';

let checkProps = function checkPropsFunction() {};

if (process.env.NODE_ENV !== 'production') {
	checkProps = function checkPropsFunction(COMPONENT, props, jsonDoc) {
		const createDocUrl = getComponentDocFn(jsonDoc);
		/* eslint-disable max-len */
		sunsetProperty(
			COMPONENT,
			props.defaultValue !== undefined,
			'defaultValue',
			'Combobox is controlled: pass `value` and update it in `events.onChange`.'
		);
		deprecatedProperty(
			COMPONENT,
			props.singleInputDisabled,
			'singleInputDisabled',
			'disabled',
			createDocUrl('disabled')
		);
		deprecatedProperty(
			COMPONENT,
			props.isInline,
			'isInline',
			'menuPosition="relative"',
			createDocUrl('menuPosition')
		);
		deprecatedProperty(
			COMPONENT,
			props.menuItem,
			'menuItem',
			'renderMenuItem',
			createDocUrl('renderMenuItem')
		);
		deprecatedProperty(
			COMPONENT,
			props.onRenderMenuItem,
			'onRenderMenuItem',
			'renderMenuItem',
			`\`renderMenuItem\` is a function called with \`{ assistiveText, isSelected, option }\`, not a component. ${createDocUrl('renderMenuItem')}`
		);
		deprecatedProperty(
			COMPONENT,
			props.readOnlyMenuItemVisibleLength,
			'readOnlyMenuItemVisibleLength',
			'menuItemVisibleLength',
			createDocUrl('menuItemVisibleLength')
		);
		['optionsSearchEntity', 'optionsAddItem'].forEach((propName) => {
			const itemWithOnClick = (props[propName] || []).find(
				(item) => item && item.onClick
			);
			deprecatedProperty(
				COMPONENT,
				itemWithOnClick && itemWithOnClick.onClick,
				`${propName}[].onClick`,
				'events.onSelectActionItem',
				`Until then, if both are set, both are called. ${createDocUrl('events')}`
			);
		});
		// SLDS deprecated the inline listbox. It puts the selected pills before
		// the input; `base` lists them after it.
		deprecatedPropertyValue(
			COMPONENT,
			{
				propAsString: 'variant',
				propValue: props.multiple ? props.variant : undefined,
				deprecatedPropValue: 'inline-listbox',
				replacementPropAsString: 'variant',
				replacementPropAsValue: 'base',
				// ROADMAP P3 keeps it through 11.x.
				removalVersion: NEXT_MAJOR_VERSION,
			},
			`This only applies with \`multiple\`: the inline listbox is deprecated in SLDS and screen readers reach the selections before the input. ${createDocUrl('variant')}`
		);
		/* eslint-enable max-len */

		// `type` is reserved for structural rows. Item options used it to
		// group under `comboboxAddSubheadings`, which now reads `category`.
		const structuralTypes = ['separator', 'header', 'footer', 'deselect'];
		const itemWithType = (props.options || []).find(
			(option) => option?.type && !structuralTypes.includes(option.type)
		);
		deprecatedProperty(
			COMPONENT,
			itemWithType?.type,
			'options[].type',
			'options[].category',
			`\`type\` only accepts ${structuralTypes.map((type) => `'${type}'`).join(', ')}. ${createDocUrl('options')}`
		);

		if (props.variant !== 'popover') {
			oneOfRequiredProperty(
				COMPONENT,
				{
					options: props.options,
				},
				createDocUrl('options')
			);
		} else {
			oneOfRequiredProperty(
				COMPONENT,
				{
					"assistiveText['popoverLabel']": props.assistiveText.popoverLabel,
				},
				createDocUrl('assistiveText')
			);
		}
	};
}

export default checkProps;
