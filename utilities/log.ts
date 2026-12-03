/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

/* eslint-disable no-console */

/**
 * Logs an event, so that the same examples work in the documentation site and
 * in Storybook. It calls `customLog` or Storybook's `action` when `event` is
 * set, and `console.log` otherwise.
 */
// The parameter type is inline, not a named interface: `log` is exported from
// the package root, and its signature types must not be declared in
// `utilities/` (see `scripts/check-package-exports.mjs`).
const log = ({
	action,
	event,
	eventName,
	data,
	customLog,
}: {
	/** The name of the event. */
	eventName?: string;
	/** The browser event. */
	event?: unknown;
	/** The callback data object. */
	data?: unknown;
	/**
	 * Storybook's `action`. `log` calls `action(eventName)(event, data)` when
	 * `event` is set.
	 */
	action?: (name?: string) => (...args: unknown[]) => void;
	/**
	 * A custom logging function, used in place of `action` and `console.log`
	 * when `event` is set. Use it for Node debugging, or to keep console output
	 * out of tests.
	 */
	customLog?: (entry: {
		eventName?: string;
		event?: unknown;
		data?: unknown;
	}) => void;
}) => {
	if (customLog && event) {
		customLog({ eventName, event, data });
	} else if (action && event) {
		// https://github.com/storybooks/storybook/tree/master/addons/actions
		action(eventName)(event, data);
	} else if (console && console.log) {
		console.log(eventName, event, data);
	}
};

export default log;
