/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import Modal from 'react-modal';

/**
 * The app element: an element, or a selector for one. `react-modal` uses the
 * first element that the selector matches.
 */
export type SettingsAppElement = string | HTMLElement;

/** The `Settings` object: global settings for the components. */
export type GlobalSettings = {
	/**
	 * Sets the path to the assets folder. A falsy `path` is ignored.
	 * Defaults to `'assets/'`.
	 */
	readonly setAssetsPath: (path?: string | null) => void;
	/** Returns the path to the assets folder. */
	readonly getAssetsPath: () => string;
	/**
	 * Sets the part of your app that `Modal` hides from assistive technology
	 * (with `aria-hidden`) while a modal is open. Pass the root node of your
	 * app, or a selector for it, such as `'#mount'`. If you do not set it,
	 * `Modal` hides `body`, and this disables some assistive technologies.
	 * A falsy `el` is ignored.
	 */
	readonly setAppElement: (el?: SettingsAppElement | null) => void;
	/** Returns the value given to `setAppElement`, or `undefined` if it is not set. */
	readonly getAppElement: () => SettingsAppElement | undefined;
};

let assetsPath = 'assets/';
let appRoot: SettingsAppElement | undefined;

const settings: GlobalSettings = {
	setAssetsPath: (path) => {
		if (path) {
			assetsPath = path;
		}
	},

	getAssetsPath: () => String(assetsPath),

	setAppElement: (el) => {
		if (el) {
			appRoot = el;
			Modal.setAppElement(el);
		}
	},

	getAppElement: () => appRoot,
};

export default settings;
