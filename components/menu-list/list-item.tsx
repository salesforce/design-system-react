/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// Deprecated. 11.0.0 deletes this file. `components/menu-dropdown` exports
// the private `ListItem`, which does not warn.

import React from 'react';
import ListItem from '../utilities/private/menu-list/item';
import exportIsDeprecated from '../../utilities/warning/export-is-deprecated';
import { REMOVAL_VERSION } from '../../utilities/warning/removal-version';
import { LIST_ITEM } from '../../utilities/constants';
import type { ListItemProps } from '../menu-dropdown/types';

/**
 * The menu item, with a one-time development warning.
 *
 * @deprecated The `components/menu-list/list-item` subpath is deprecated, and 11.0.0 removes it. Import `ListItem` from `components/menu-dropdown`.
 */
const DeprecatedListItem: ((
	props: Partial<ListItemProps>
) => React.JSX.Element) & {
	displayName?: string;
} = (props) => {
	exportIsDeprecated(
		'components/menu-list/list-item',
		`\`components/menu-list/list-item\` is removed in ${REMOVAL_VERSION}. Import \`ListItem\` from \`components/menu-dropdown\`.`
	);
	return <ListItem {...props} />;
};
DeprecatedListItem.displayName = LIST_ITEM;

export default DeprecatedListItem;
