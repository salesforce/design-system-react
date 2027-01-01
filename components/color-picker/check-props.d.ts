/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

/** Warns in development about deprecated, removed and missing props. */
declare function checkProps(
	componentName: string,
	props: object,
	jsonDoc?: unknown
): void;

export default checkProps;
