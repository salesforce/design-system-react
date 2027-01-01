/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// Deprecated. 11.0.0 deletes this file. `MenuDropdown` imports the private
// `List`, which does not warn.

import List from '../utilities/private/menu-list/index';
import exportIsDeprecated from '../../utilities/warning/export-is-deprecated';
import { REMOVAL_VERSION } from '../../utilities/warning/removal-version';

/**
 * The menu list, with a one-time development warning. It is a subclass of the
 * private `List`, so a `ref` still gets the class instance.
 *
 * @deprecated The `components/menu-list/list` subpath is deprecated, and 11.0.0 removes it. Use `MenuDropdown`.
 */
class DeprecatedList extends List {
	render() {
		exportIsDeprecated(
			'components/menu-list/list',
			`\`components/menu-list/list\` is internal and is removed in ${REMOVAL_VERSION}. Use \`MenuDropdown\`.`
		);
		return super.render();
	}
}

export default DeprecatedList;
