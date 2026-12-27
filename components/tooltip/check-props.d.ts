/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import type { TooltipInjectedProps, TooltipProps } from './index';

/**
 * Development-only prop checker that validates component props and
 * issues warnings for removed properties.
 */
declare function checkProps(
	componentName: string,
	props: TooltipProps & TooltipInjectedProps & { children?: unknown },
	jsonDoc?: Record<string, unknown>
): void;

export default checkProps;
