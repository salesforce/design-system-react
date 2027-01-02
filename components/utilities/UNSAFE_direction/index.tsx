/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import React, { type Consumer, type ReactNode } from 'react';
import DirectionSettings, {
	DirectionSettingsContext,
} from '../../direction-settings';
import exportIsDeprecated from '../../../utilities/warning/export-is-deprecated';
import { REMOVAL_VERSION } from '../../../utilities/warning/removal-version';
import type { Direction } from '../../../types/common';

// Declared in `types/common`, so the root and this module export the same type.
export type { Direction };

// Constants to specify directions: Left-to-Right (ltr) or Right-to-Left (rtl)
export const DIRECTIONS = {
	LTR: 'ltr',
	RTL: 'rtl',
} as const satisfies Record<string, Direction>;

const DeprecatedDirectionProvider = ({
	value,
	children,
}: {
	value: Direction;
	children?: ReactNode;
}): React.ReactElement => {
	exportIsDeprecated(
		'UNSAFE_DirectionSettings',
		`Use \`<DirectionSettings direction>\` in place of \`<UNSAFE_DirectionSettings.Provider value>\`. ${REMOVAL_VERSION} removes \`UNSAFE_DirectionSettings\`.`
	);
	return <DirectionSettings direction={value}>{children}</DirectionSettings>;
};

DeprecatedDirectionProvider.displayName = 'UNSAFE_DirectionSettings.Provider';

/**
 * The old direction context. `Provider` renders `DirectionSettings` and warns
 * once; `Consumer` reads `DirectionSettingsContext`. In 11.0.0, delete this
 * object and its root re-export.
 *
 * @deprecated The `UNSAFE_DirectionSettings` export is deprecated. Use `DirectionSettings` (`<DirectionSettings direction="rtl">`). 11.0.0 removes the export.
 */
// eslint-disable-next-line camelcase
const UNSAFE_DirectionSettings: {
	Provider: typeof DeprecatedDirectionProvider;
	Consumer: Consumer<Direction>;
} = {
	Provider: DeprecatedDirectionProvider,
	Consumer: DirectionSettingsContext.Consumer,
};

// eslint-disable-next-line camelcase
export { UNSAFE_DirectionSettings as default };
