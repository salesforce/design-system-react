/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import React from 'react';
import UtilityIcon from './index';
import exportIsDeprecated from '../../../utilities/warning/export-is-deprecated';
import type { UtilityIconProps } from '../../icon';

/**
 * The root `UtilityIcon` export: the internal `UtilityIcon`, with a one-time
 * development warning. Components import `./index`, which does not warn.
 *
 * @deprecated `UtilityIcon` is internal. Use `Icon`. Removed in 11.0.0.
 */
const DeprecatedUtilityIcon = ({
	ref: _ref, // eslint-disable-line @typescript-eslint/no-unused-vars
	...props
}: UtilityIconProps): React.ReactElement => {
	exportIsDeprecated(
		'UtilityIcon',
		'`UtilityIcon` is internal and is removed from the package root in 11.0.0. Use `Icon`.'
	);
	return <UtilityIcon {...props} />;
};

DeprecatedUtilityIcon.displayName = 'UtilityIcon';

export default DeprecatedUtilityIcon;
