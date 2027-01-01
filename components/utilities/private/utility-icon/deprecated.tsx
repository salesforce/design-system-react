/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import React from 'react';
import UtilityIcon from './index';
import exportIsDeprecated from '../../../../utilities/warning/export-is-deprecated';
import { REMOVAL_VERSION } from '../../../../utilities/warning/removal-version';
import type { IconSvgProps } from '../../../icon';

/**
 * The root `UtilityIcon` export: the internal `UtilityIcon`, with a one-time
 * development warning. Components import `./index`, which does not warn.
 * In 11.0.0, delete this file and its two re-exports in `components/index.ts`.
 * Keep `./index`.
 *
 * @deprecated The root `UtilityIcon` export is deprecated. Use `Icon`. 11.0.0 removes the export, not the internal component.
 */
const DeprecatedUtilityIcon = ({
	ref: _ref, // eslint-disable-line @typescript-eslint/no-unused-vars
	...props
}: IconSvgProps): React.ReactElement => {
	exportIsDeprecated(
		'UtilityIcon',
		`\`UtilityIcon\` is internal and is removed from the package root in ${REMOVAL_VERSION}. Use \`Icon\`.`
	);
	return <UtilityIcon {...props} />;
};

DeprecatedUtilityIcon.displayName = 'UtilityIcon';

export default DeprecatedUtilityIcon;
