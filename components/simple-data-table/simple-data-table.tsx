/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

/**
 * SimpleDataTable TypeScript wrapper and exports
 *
 * The main SimpleDataTable component lives in `index.tsx`. This file re-exports it
 * along with the TypeScript-converted subcomponents and shared prop types.
 */

// Re-export the main component
export { default } from './index';

// Export TypeScript-converted subcomponents. The corresponding `*Props` types
// are re-exported once via `export * from './types'` below (their canonical
// home) to avoid duplicate-export conflicts.
export { default as SimpleDataTableInteractiveElement } from './interactive-element';
export { default as SimpleDataTableInteractiveLink } from './interactive-link';

// Export types
export * from './types';
