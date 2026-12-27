/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// The release that removes what is deprecated now. Props deprecated in the
// 11.0.0 release candidates work only in those releases.
export const REMOVAL_VERSION = '11.0.0';

// The major after 11.0.0. A deprecation that stays in 11.x (ROADMAP P3) passes
// this as `removalVersion`. At GA, REMOVAL_VERSION becomes 12.0.0.
export const NEXT_MAJOR_VERSION = '12.0.0';
