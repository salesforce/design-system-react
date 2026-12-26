/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */
/* eslint-disable import/no-mutable-exports */

import sunsetProperty from '../../utilities/warning/sunset-property';
import getComponentDocFn from '../../utilities/get-component-doc';
import warning from 'warning';
import incompatibleProps from '../../utilities/warning/incompatible-props';

let checkProps = function checkPropsFunction() {};

if (process.env.NODE_ENV !== 'production') {
	checkProps = function checkPropsFunction(COMPONENT, props, jsonDoc) {
		const createDocUrl = getComponentDocFn(jsonDoc);
		const comment = 'Only `type="base"` supports this prop.';
		const baseOnlyProps = [
			['orientation', ['vertical']],
			['tooltipIsOpenSteps', null],
			['tooltipPosition', null],
			['variant', ['modal', 'setup-assistant', 'shade']],
		];

		baseOnlyProps.forEach(([propName, values]) => {
			incompatibleProps(
				COMPONENT,
				props,
				'type',
				['path'],
				propName,
				values,
				comment
			);
		});

		[
			['completedSteps', props.hasRemovedCompletedSteps, 'completed'],
			['disabledSteps', props.hasRemovedDisabledSteps, 'disabled'],
			['errorSteps', props.hasRemovedErrorSteps, 'error'],
		].forEach(([name, isPassed, status]) => {
			sunsetProperty(
				COMPONENT,
				isPassed || undefined,
				name,
				`Use \`steps[].status\` ('${status}') instead. ${createDocUrl('steps')}`
			);
		});
		warning(
			!props.hasInvalidSteps,
			`[Design System React] \`steps\` of ${COMPONENT} must be an array of steps that each have a \`label\`; using the default steps instead.`
		);
		sunsetProperty(
			COMPONENT,
			props.hasSelectedStepWithoutId || undefined,
			'selectedStep without an id',
			`A step is no longer matched by its content. Pass the step's \`id\` instead. ${createDocUrl('selectedStep')}`
		);
		sunsetProperty(
			COMPONENT,
			props.hasRemovedSetupAssistantAction || undefined,
			'steps[].onRenderSetupAssistantAction',
			`Use \`steps[].setupAssistantAction\` instead. ${createDocUrl('steps')}`
		);
	};
}

export default checkProps;
