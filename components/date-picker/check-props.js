/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */
/* eslint-disable import/no-mutable-exports */
/* eslint-disable  max-len */

import warning from 'warning';

import requiredProperty from '../../utilities/warning/required-property';
import sunsetProperty from '../../utilities/warning/sunset-property';
import getComponentDocFn from '../../utilities/get-component-doc';

let checkProps = function checkPropsFunction() {};

if (process.env.NODE_ENV !== 'production') {
	let hasWarnedMissingValue = false;

	checkProps = function checkPropsFunction(COMPONENT, props, jsonDoc) {
		const createDocUrl = getComponentDocFn(jsonDoc);

		if (!hasWarnedMissingValue) {
			warning(
				props.value !== undefined,
				`[Design System React] \`value\` is required by ${COMPONENT}. DatePicker is controlled: pass a \`Date\` (or \`null\` for no date) and update it in \`onChange\`. A missing \`value\` is treated as \`null\`.`
			);
			hasWarnedMissingValue = props.value === undefined;
		}

		requiredProperty(
			COMPONENT,
			props.onChange !== undefined || !!props.disabled,
			'onChange',
			`DatePicker is controlled: without \`onChange\`, picking a date does nothing. Update \`value\` from \`data.date\` in \`onChange\`, or set \`disabled\`. ${createDocUrl(
				'onChange'
			)}`
		);

		sunsetProperty(
			COMPONENT,
			props.formattedValue,
			'formattedValue',
			'DatePicker is controlled: pass `value` (a `Date`, or `null`) and update it in `onChange`. The input text is derived from `value` with `formatter`.'
		);

		sunsetProperty(
			COMPONENT,
			props.children,
			'children',
			`Pass your own \`Input\` element to the \`input\` prop instead. Its props are shallow merged. ${createDocUrl(
				'input'
			)}`
		);
		sunsetProperty(
			COMPONENT,
			props.label,
			'label',
			`Use \`labels.label\` instead. ${createDocUrl('labels')}`
		);
		sunsetProperty(
			COMPONENT,
			props.placeholder,
			'placeholder',
			`Use \`labels.placeholder\` instead. ${createDocUrl('labels')}`
		);
		sunsetProperty(
			COMPONENT,
			props.assistiveTextOpenCalendar,
			'assistiveTextOpenCalendar',
			`Use \`assistiveText.openCalendar\` instead. ${createDocUrl(
				'assistiveText'
			)}`
		);

		sunsetProperty(
			COMPONENT,
			props.onFocus,
			'onFocus',
			`Set \`onFocus\` on your own \`Input\` in the \`input\` prop instead: its props are shallow merged. ${createDocUrl('input')}`
		);

		sunsetProperty(
			COMPONENT,
			props.onBlur,
			'onBlur',
			`Set \`onBlur\` on your own \`Input\` in the \`input\` prop instead: its props are shallow merged. ${createDocUrl('input')}`
		);

		sunsetProperty(
			COMPONENT,
			props.abbrWeekDayLabels,
			'abbrWeekDayLabels',
			`Use \`labels.abbreviatedWeekDays\` instead. ${createDocUrl('labels')}`
		);

		sunsetProperty(
			COMPONENT,
			props.onDateChange,
			'onDateChange',
			`Use \`onChange\` instead: it receives an event and a data object of the shape \`{ date, formattedDate, timezoneOffset }\`. ${createDocUrl('onChange')}`
		);

		sunsetProperty(
			COMPONENT,
			props.onKeyDown,
			'onKeyDown',
			`Set \`onKeyDown\` on your own \`Input\` in the \`input\` prop instead: its props are shallow merged. ${createDocUrl('input')}`
		);

		sunsetProperty(
			COMPONENT,
			props.required,
			'required',
			`Set \`required\` on your own \`Input\` in the \`input\` prop instead: its props are shallow merged. ${createDocUrl('input')}`
		);

		sunsetProperty(
			COMPONENT,
			props.strValue,
			'strValue',
			`Use \`value\` (a \`Date\`, or \`null\`) instead. ${createDocUrl('value')}`
		);

		sunsetProperty(
			COMPONENT,
			props.isInline,
			'isInline',
			`Use \`menuPosition="relative"\` instead. ${createDocUrl('menuPosition')}`
		);
	};
}

export default checkProps;
