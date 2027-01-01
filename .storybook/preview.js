// Tell React 19 this is not a testing environment
// This prevents false warnings about act() from state updates in Storybook
globalThis.IS_REACT_ACT_ENVIRONMENT = false;

// Configure Modal to use #storybook-root for accessibility
// This silences the "App element is not defined" warning
import Settings from '../components/settings';
import SimpleDataTableHighlightCell from '../components/simple-data-table/highlight-cell';
import ThemedDocsContainer from './docs-container';
import { themeDecorator } from './preview-decorator';
import { DEFAULT_THEME } from './themes';

// Set after DOM is ready
if (typeof document !== 'undefined') {
	// Use requestAnimationFrame to ensure #storybook-root exists
	requestAnimationFrame(() => {
		const root = document.getElementById('storybook-root') || document.body;
		Settings.setAppElement(root);
	});
}

// The dynamic code snippet of a control story names each element by its
// `displayName`, such as `SLDSInput`. Apps import the component under its
// module name (`import Input from '.../components/input'`), so show that.
// Most names only drop the `SLDS` prefix; these differ from the import name.
const IMPORT_NAMES = {
	ComboboxWithClickOutside: 'Combobox',
	DatepickerWithClickOutside: 'DatePicker',
	SLDSFilesFile: 'FilesFile',
	SLDSFilesMore: 'FilesMoreFiles',
	SLDSIconInput: 'InputIcon',
	SLDSPopoverEditDialog: 'EditDialog',
	SLDSPopoverTooltip: 'Tooltip',
	SLDSSearch: 'InputSearch',
	SLDSWelcomeMatBadge: 'WelcomeMatInfoBadge',
};
// Components that share another component's `displayName`.
const IMPORT_NAMES_BY_TYPE = new Map([
	[SimpleDataTableHighlightCell, 'SimpleDataTableHighlightCell'],
]);
const SYMBOL_NAMES = {
	'react.fragment': 'Fragment',
	'react.suspense': 'Suspense',
	'react.strict_mode': 'StrictMode',
	'react.profiler': 'Profiler',
};
const jsxDisplayName = (element) => {
	const { type } = element;
	if (typeof type === 'string') return type;
	if (typeof type === 'symbol') {
		return SYMBOL_NAMES[type.description] ?? type.description ?? 'Component';
	}
	if (IMPORT_NAMES_BY_TYPE.has(type)) return IMPORT_NAMES_BY_TYPE.get(type);
	const name =
		type.displayName ??
		type.render?.displayName ??
		type.render?.name ??
		type.type?.displayName ??
		type.type?.name ??
		(type.name && type.name !== '_default' ? type.name : undefined) ??
		'Component';
	return IMPORT_NAMES[name] ?? name.replace(/^SLDS(?=[A-Z])/, '');
};

/** @type { import('@storybook/react-vite').Preview } */
const preview = {
	// Applies the SLDS 2 theme + color scheme to the preview canvas.
	decorators: [themeDecorator],
	// Toolbar globals, modeled on the upstream SLDS 2 Storybook.
	globalTypes: {
		themeName: {
			description: 'SLDS 2 design token theme',
			defaultValue: DEFAULT_THEME,
			toolbar: {
				title: 'Theme',
				icon: 'photo',
				items: [
					{ value: 'lightning-blue', title: 'Lightning Blue' },
					{ value: 'cosmos', title: 'Cosmos (SLDS2)' },
					{ value: 'pearl', title: 'Pearl (Alpha)' },
				],
				dynamicTitle: true,
			},
		},
		theme: {
			description: 'Color scheme for the theme',
			defaultValue: 'light',
			toolbar: {
				title: 'Color Scheme',
				icon: 'circlehollow',
				items: [
					{ value: 'light', icon: 'sun', title: 'Light' },
					{ value: 'dark', icon: 'moon', title: 'Dark' },
					{ value: 'system', icon: 'contrast', title: 'System' },
				],
				dynamicTitle: true,
			},
		},
	},
	parameters: {
		// Get started first (and the default landing story), then components.
		options: {
			storySort: { order: ['Get started', 'Components', 'Utilities'] },
		},
		// Accessibility addon configuration (axe rulesets, modeled on SLDS 2).
		a11y: {
			context: '#storybook-root',
			options: {
				runOnly: [
					'wcag2a',
					'wcag2aa',
					'wcag21a',
					'wcag21aa',
					'wcag22aa',
					'best-practice',
				],
			},
		},
		// Controls addon configuration
		controls: {
			matchers: {
				color: /(background|color)$/i,
				date: /Date$/i,
			},
		},
		jsx: { displayName: jsxDisplayName },
		// Documentation configuration
		docs: {
			// A "Code" tab in the addon panel of every story (not the docs
			// pages): the story's source, or a recipe's whole file.
			codePanel: true,
			toc: true,
			// Light or dark docs blocks to match the Color Scheme toolbar.
			container: ThemedDocsContainer,
		},
	},
	tags: ['autodocs'],
};

export default preview;
