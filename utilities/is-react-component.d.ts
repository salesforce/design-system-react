/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import type { ReactElement } from 'react';

/**
 * True for an element whose `type` is a function, or for an element with the
 * legacy `Symbol(react.element)` tag. A React 19 host element such as `<img />`
 * is neither.
 */
declare function isReactComponent(object: unknown): object is ReactElement;

export default isReactComponent;
