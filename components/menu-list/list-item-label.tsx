/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// Deprecated. 11.0.0 deletes this file. `components/menu-dropdown` exports
// the private `ListItemLabel`, which does not warn.

import ListItemLabel from '../utilities/private/menu-list/item-label';
import exportIsDeprecated from '../../utilities/warning/export-is-deprecated';
import { REMOVAL_VERSION } from '../../utilities/warning/removal-version';
import { LIST_ITEM_LABEL } from '../../utilities/constants';
import type { ListItemLabelProps } from '../menu-dropdown/types';

/**
 * The menu item label, with a one-time development warning.
 *
 * @deprecated The `components/menu-list/list-item-label` subpath is deprecated, and 11.0.0 removes it. Import `ListItemLabel` from `components/menu-dropdown`.
 */
const DeprecatedListItemLabel = (props: ListItemLabelProps) => {
	exportIsDeprecated(
		'components/menu-list/list-item-label',
		`\`components/menu-list/list-item-label\` is removed in ${REMOVAL_VERSION}. Import \`ListItemLabel\` from \`components/menu-dropdown\`.`
	);
	return <ListItemLabel {...props} />;
};

DeprecatedListItemLabel.displayName = LIST_ITEM_LABEL;

export default DeprecatedListItemLabel;
