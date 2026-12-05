/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */
/* eslint-disable import/no-mutable-exports */

/** The hosted v11 docs: Storybook, with the LLM docs at the root. */
export const DOCS_SITE =
	'https://opensource.salesforce.com/design-system-react/';

/**
 * The Storybook docs page of a component. A component's stories file has the
 * title `Components/<classKey>` (its `component.json` `classKey`), and
 * Storybook makes the page id from the title: `Components/ButtonGroup` is
 * `components-buttongroup--docs`. `scripts/__tests__/storybook-doc-links.test.mjs`
 * checks every component against Storybook's own `toId`.
 */
export const storybookDocsUrl = (classKey) =>
	classKey
		? `${DOCS_SITE}?path=/docs/components-${classKey.toLowerCase()}--docs`
		: DOCS_SITE;

let getComponentDocFn = function getComponentDocFnEmpty() {};

if (process.env.NODE_ENV !== 'production') {
	/**
	 * Returns the link that a component's prop warnings end with. Callers pass
	 * the prop name, but Storybook has no anchor per prop, so every warning
	 * links the component's docs page.
	 */
	getComponentDocFn = function getComponentDocFnInside(jsonDoc) {
		const url = storybookDocsUrl(jsonDoc && jsonDoc.classKey);
		return () => `See the documentation: ${url}`;
	};
}

export default getComponentDocFn;
