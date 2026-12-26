/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */
/* eslint-disable import/no-mutable-exports */

import deprecatedProperty from '../../utilities/warning/deprecated-property';
import deprecatedPropertyValue from '../../utilities/warning/deprecated-property-value';
import oneOfRequiredProperty from '../../utilities/warning/one-of-required-property';
import getComponentDocFn from '../../utilities/get-component-doc';
import sunsetProperty from '../../utilities/warning/sunset-property';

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
		sunsetProperty(
			COMPONENT,
			props.singleInputDisabled,
			'singleInputDisabled',
			`Use \`disabled\`, which disables the input in every variant. ${createDocUrl('disabled')}`
		);
		sunsetProperty(
			COMPONENT,
			props.isInline,
			'isInline',
			`Use \`menuPosition="relative"\` instead. ${createDocUrl('menuPosition')}`
		);
		sunsetProperty(
			COMPONENT,
			props.menuItem,
			'menuItem',
			`Use \`renderMenuItem\`, a function called with \`{ assistiveText, isSelected, option }\`, not a component. ${createDocUrl('renderMenuItem')}`
		);
		sunsetProperty(
			COMPONENT,
			props.onRenderMenuItem,
			'onRenderMenuItem',
			`Use \`renderMenuItem\`, a function called with \`{ assistiveText, isSelected, option }\`, not a component. ${createDocUrl('renderMenuItem')}`
		);
		sunsetProperty(
			COMPONENT,
			props.readOnlyMenuItemVisibleLength,
			'readOnlyMenuItemVisibleLength',
			`Use \`menuItemVisibleLength\` instead. ${createDocUrl('menuItemVisibleLength')}`
		);
		['optionsSearchEntity', 'optionsAddItem'].forEach((propName) => {
			const itemWithOnClick = (props[propName] || []).find(
				(item) => item && item.onClick
			);
			sunsetProperty(
				COMPONENT,
				itemWithOnClick && itemWithOnClick.onClick,
				`${propName}[].onClick`,
				`Use \`events.onSelectActionItem\` instead. ${createDocUrl('events')}`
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
