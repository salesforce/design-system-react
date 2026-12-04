import React from 'react';
import { addons } from 'storybook/manager-api';
import { ControlsIcon, MarkupIcon } from '@storybook/icons';
import { GLOBALS_UPDATED, SET_GLOBALS } from 'storybook/internal/core-events';
import { darkTheme, isDarkScheme, lightTheme } from './storybook-themes';

// The Storybook chrome (sidebar, toolbar, addon panel) follows the canvas's
// Color Scheme toolbar global (light, dark or system; see preview.js), not
// Storybook's own OS-based default.

const osDark = window.matchMedia('(prefers-color-scheme: dark)');
let scheme = 'light';
let applied;

const apply = () => {
	const mode = isDarkScheme(scheme) ? 'dark' : 'light';
	// manager.css reads this for its own light/dark colors.
	document.documentElement.dataset.dsrScheme = scheme;
	if (mode !== applied) {
		applied = mode;
		addons.setConfig({ theme: mode === 'dark' ? darkTheme : lightTheme });
	}
};

const fromGlobals = ({ globals } = {}) => {
	scheme = globals?.theme || 'light';
	apply();
};

// The Color Scheme global can also come from the URL (&globals=theme:dark),
// so read it before the first paint rather than waiting for the preview.
const urlScheme = new URLSearchParams(window.location.search)
	.get('globals')
	?.match(/(?:^|;)theme:(light|dark|system)(?:;|$)/)?.[1];
if (urlScheme) scheme = urlScheme;

// A story tagged `controls` (it only sets args) or `recipe` (it renders a
// typed __examples__ file) gets an icon before its name in the sidebar. See
// "Writing stories" in docs/codebase-overview.md.
const KINDS = [
	{ tag: 'recipe', Icon: MarkupIcon, label: 'Recipe: a typed example file' },
	{ tag: 'controls', Icon: ControlsIcon, label: 'Controls story' },
];
const visuallyHidden = {
	position: 'absolute',
	width: 1,
	height: 1,
	overflow: 'hidden',
	clip: 'rect(0 0 0 0)',
	whiteSpace: 'nowrap',
};
const renderLabel = (item) => {
	if (item.type !== 'story') return undefined;
	const kind = KINDS.find(({ tag }) => item.tags?.includes(tag));
	if (!kind) return undefined;
	return React.createElement(
		'span',
		{
			title: kind.label,
			style: { display: 'inline-flex', alignItems: 'center', gap: 6 },
		},
		React.createElement(kind.Icon, {
			size: 12,
			'aria-hidden': true,
			style: { flexShrink: 0, opacity: 0.7 },
		}),
		React.createElement('span', { style: visuallyHidden }, `${kind.label}: `),
		item.name
	);
};

addons.setConfig({
	sidebar: { renderLabel },
	layoutCustomisations: {
		// Hide the addon panel and the toolbar on the Get started landing page
		// only; every component story keeps them as the user last left them.
		// The page has its own Color Scheme menu in place of the toolbar's.
		showPanel: (state, defaultValue) =>
			state.storyId?.startsWith('introduction--') ? false : defaultValue,
		showToolbar: (state, defaultValue) =>
			state.storyId?.startsWith('introduction--') ? false : defaultValue,
	},
});
apply();

addons.register('dsr/color-scheme', (api) => {
	api.on(SET_GLOBALS, fromGlobals);
	api.on(GLOBALS_UPDATED, fromGlobals);
	osDark.addEventListener('change', apply);
});
