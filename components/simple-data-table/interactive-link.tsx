/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import type { ComponentType } from 'react';
import InteractiveElement from './interactive-element';
import Link from './private/link';
import type {
	SimpleDataTableInteractiveElementProps,
	SimpleDataTableInteractiveLinkProps,
} from './types';

export type { SimpleDataTableInteractiveLinkProps };

/** A link in a `SimpleDataTable` cell that takes part in table keyboard navigation. */
const SimpleDataTableInteractiveLink: ComponentType<
	SimpleDataTableInteractiveLinkProps & SimpleDataTableInteractiveElementProps
> = InteractiveElement(Link);

export default SimpleDataTableInteractiveLink;
