/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import React from 'react';
import { SIMPLE_DATA_TABLE_COLUMN } from '../../utilities/constants';
import type {
	SimpleDataTableColumnProps,
	SimpleDataTableItem,
	SimpleDataTableRow,
} from './types';

export type { SimpleDataTableColumnProps };

/**
 * Columns define the structure of the data displayed in the SimpleDataTable.
 * This component doesn't render anything - it's used for configuration.
 * Pass the row type to check `property`: `<SimpleDataTableColumn<MyRow> property="name" />`.
 */
const SimpleDataTableColumn: (<
	T extends SimpleDataTableItem = SimpleDataTableRow,
>(
	props: SimpleDataTableColumnProps<T>
) => React.ReactNode) & { displayName?: string } = () =>
	// This component doesn't render anything.
	// It's used as a configuration element parsed by SimpleDataTable.
	null;

SimpleDataTableColumn.displayName = SIMPLE_DATA_TABLE_COLUMN;

export default SimpleDataTableColumn;
