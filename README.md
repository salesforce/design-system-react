# Lightning Design System _for_ React

### Accessible, localization-friendly, presentational React components

> **📦 You are reading the docs for v11, which is at the release-candidate stage.**
> v11 is a rewrite for React 19, TypeScript, and SLDS 2. Install it with the `@rc` tag; a plain `npm install` still gives you the stable 0.10.x release.
> Using 0.10.x? See the [0.10.x README](https://github.com/salesforce/design-system-react/tree/0.10.x#readme) and the [0.10.x documentation site](https://design-system-react-site.herokuapp.com).
> The remaining v11 work is tracked in [ROADMAP.md](ROADMAP.md).

## Versions

| npm tag   | Version | Branch                                                                    | React   | Styles                                    | Docs                                                                                                                                               |
| --------- | ------- | ------------------------------------------------------------------------- | ------- | ----------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@rc`     | 11.x    | [`master`](https://github.com/salesforce/design-system-react)             | ^19.2   | SLDS 2 (`@salesforce-ux/design-system-2`) | This README, [CHANGELOG.md](CHANGELOG.md)                                                                                                          |
| `@latest` | 0.10.x  | [`0.10.x`](https://github.com/salesforce/design-system-react/tree/0.10.x) | >= 16.8 | SLDS 1 (`@salesforce-ux/design-system`)   | [0.10.x README](https://github.com/salesforce/design-system-react/tree/0.10.x#readme), [docs site](https://design-system-react-site.herokuapp.com) |

`@rc` points to the latest 11.0.0 release candidate. Use `@latest` for the latest stable release. The older `@alpha` tag stays on 11.0.0-alpha.11 and gets no more releases. Releases and their notes are listed on the [GitHub Releases](https://github.com/salesforce/design-system-react/releases) page.

v11 is not a drop-in upgrade from 0.10.x: some components were removed or renamed, and many props changed. The [migration guide](docs/migration-v11.md) maps each 0.10.x pattern to its v11 replacement; [CHANGELOG.md](CHANGELOG.md) has the full list.

From 11.0.0 on, releases follow the [Versioning & Support Policy](docs/codebase-overview.md#versioning--support-policy): what a major, minor or patch can change, how deprecations work, and how fixes reach consumers. The [Breaking-Change Taxonomy](docs/codebase-overview.md#breaking-change-taxonomy) defines breaking changes by what `getByRole` and `getByLabelText` queries see.

## Highlights

- **SLDS 2** — Styled by the [SLDS 2](https://www.lightningdesignsystem.com/) npm package, with the Cosmos (default) and Lightning Blue themes
- **Dark mode** — Light, dark, and system color schemes from the SLDS 2 stylesheet
- **React 19** — Function components and hooks
- **TypeScript** — Type definitions ship with the package
- **Accessible** — Built to WCAG 2.1 AA, with keyboard navigation and screen reader support

## Install

```bash
npm install @salesforce/design-system-react@rc
```

Without the `@rc` tag, npm installs 0.10.x. Release candidates can still include breaking changes before 11.0.0: props deprecated during the RCs are removed in 11.0.0. Pin the exact version you tested against (for example, `11.0.0-rc.3`), and move off deprecated props before you upgrade to 11.0.0.

npm 7 and later, and pnpm 8 and later, also install the peer dependencies: `react`, `react-dom`, `@salesforce-ux/design-system`, which provides the icons, and `@salesforce-ux/design-system-2`, which provides the stylesheet. Yarn doesn't install peers; add the stylesheet package yourself with `yarn add @salesforce-ux/design-system-2` (and React and the icons package if you don't have them).

### Troubleshooting `ERESOLVE` errors

- **`Found: react@18…`**: v11 requires React 19.2 or later. Upgrade React, or stay on 0.10.x.
- **`Found: @salesforce-ux/design-system@…`**: 11.0.0-alpha.4 and earlier pin this peer dependency to exactly `2.25.0-alpha.2`, so a project that already has another version fails to install. 11.0.0-alpha.5 and later, including every `@rc` release, accept any 2.x version from `2.25.0-alpha.2` on, so the fix is to install `@rc`. If you must stay on an affected version, install it with `--legacy-peer-deps`. That flag also skips automatic peer installs, so add React yourself:

  ```bash
  npm install @salesforce/design-system-react@11.0.0-alpha.4 react@^19.2.0 react-dom@^19.2.0 --legacy-peer-deps
  ```

## Requirements

- **React and React DOM**: ^19.2.0
- **Node.js**: >= 24 (declared in `engines`; npm warns on older versions)
- **A bundler that understands the `exports` field** (Vite, webpack 5, Rollup, esbuild, and so on). The package ships ES modules, CommonJS, and `.d.ts` files.

## Documentation

- **Storybook**: [opensource.salesforce.com/design-system-react](https://opensource.salesforce.com/design-system-react/), built from the `docs-latest` branch, which a maintainer moves to each release.
- **For LLM agents**: [`llms.txt`](https://opensource.salesforce.com/design-system-react/llms.txt) indexes one markdown file per component (import lines, props table, examples), generated from the package's `.d.ts` files. [`llms-full.txt`](https://opensource.salesforce.com/design-system-react/llms-full.txt) has them all in one file.
- **Offline, in your project**: the same files ship in the package. Point your coding agent at `node_modules/@salesforce/design-system-react/dist/llms/llms.txt`; it matches the version you installed, which the hosted copy (the latest release) may not.
- **Rules for coding agents**: [`rules.md`](https://opensource.salesforce.com/design-system-react/rules.md) (also in `dist/llms/`) has a quick start and the library's rules: `(event, data)` callbacks, controlled props, labels, SLDS layout classes. Copy it into your `AGENTS.md`, `CLAUDE.md` or editor rules file.
- **Types**: the `.d.ts` files are the API contract, with JSDoc on the props. Props marked `@deprecated` name their replacement.

### Files for LLM agents

The package has these files in `dist/llms/`. The docs site serves the same files at its root, for the latest release.

| File                            | What it has                                                                                             |
| ------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `llms.txt`                      | The index: the quick start, and a link to each component file and guide. Start here.                    |
| `llms-full.txt`                 | The props and one example for each component, in one file                                               |
| `rules.md`                      | The quick start and the library's rules                                                                 |
| `docs/migration-v11.md`         | Each 0.10.x pattern and its v11 replacement                                                             |
| `components/<name>.md`          | One file for each component: description, import lines, props table and examples                        |
| `components/<name>.examples.md` | More examples, for a component that has too many to fit in `<name>.md`. The component file links to it. |

## Getting Started

Welcome to this community-supported project! This library is the [React](https://react.dev/) implementation of the [Salesforce Lightning Design System](https://www.lightningdesignsystem.com/).

- [Usage](#usage)
- [Contributing](CONTRIBUTING.md)
- [Codebase overview](docs/codebase-overview.md)

## Usage

### Package imports

```tsx
import {
	Button,
	IconSettings,
	type ButtonProps,
} from '@salesforce/design-system-react';

const saveButton: ButtonProps = { label: 'Hello Button', variant: 'brand' };

function App() {
	return (
		<IconSettings iconPath="/assets/icons">
			<Button {...saveButton} />
		</IconSettings>
	);
}
```

The package root exports every component's prop types and related types (for example `ButtonProps`, `ComboboxProps`, `TreeNode`) as type-only exports.

### Individual component imports

Most components also have their own entry point:

```tsx
import Button from '@salesforce/design-system-react/components/button';
import IconSettings from '@salesforce/design-system-react/components/icon-settings';
```

### Modal app element

When a `Modal` opens, it sets `aria-hidden="true"` on your app element to hide the rest of the page from assistive technology. If you do not set an app element, `Modal` hides `body`, and this can break some screen readers. Set the app element once, before a modal opens:

```tsx
import { Settings } from '@salesforce/design-system-react';

Settings.setAppElement('#root');
```

`#root` is the root node of your application. `Settings` is also available from `@salesforce/design-system-react/components/settings` as the default export.

### Catch deprecated props

Deprecated props still compile in the v11 rc releases, and 11.0.0 removes them. Enable [`@typescript-eslint/no-deprecated`](https://typescript-eslint.io/rules/no-deprecated/) so that using one is a lint error that names the replacement. This matters most if coding agents work in your repo, because they read lint output, not editor strikethroughs:

```js
// eslint.config.mjs
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig(tseslint.configs.base, {
	files: ['**/*.{ts,tsx}'],
	languageOptions: { parserOptions: { projectService: true } },
	rules: { '@typescript-eslint/no-deprecated': 'error' },
});
```

See [docs/lint-deprecated-props.md](docs/lint-deprecated-props.md).

## Styling

The components render SLDS markup but don't ship CSS. Add an SLDS 2 stylesheet from
[`@salesforce-ux/design-system-2`](https://www.npmjs.com/package/@salesforce-ux/design-system-2),
a peer dependency of this package. Cosmos is the default theme. If your bundler handles CSS
imports (Vite, webpack, and so on), import it once at your app's entry point:

```tsx
import '@salesforce-ux/design-system-2/dist/css/bundled/slds2.cosmos.css';
```

Without a bundler, serve the package's `dist/css` folder from your app and link the stylesheet:

```html
<link rel="stylesheet" href="/slds2/bundled/slds2.cosmos.css" />
```

Here `/slds2` is wherever you serve `dist/css`, e.g.
`app.use('/slds2', express.static('node_modules/@salesforce-ux/design-system-2/dist/css'))`.

> **Note:** The stylesheet references a few images (avatar placeholders, Einstein
> backgrounds) through `../../public/` URLs that `@salesforce-ux/design-system-2`
> 2.264.x doesn't include. Vite warns and builds anyway; with webpack, set
> `css-loader`'s `url` option to skip those paths. Components that don't use those
> images are unaffected.

The package's `dist/css/bundled/` folder has these stylesheets:

| File                              | Theme                  |
| --------------------------------- | ---------------------- |
| `slds2.cosmos.css`                | Cosmos (default)       |
| `slds2.lightning-blue.css`        | Lightning Blue         |
| `slds2.scoped.cosmos.css`         | Cosmos, scoped         |
| `slds2.scoped.lightning-blue.css` | Lightning Blue, scoped |

### Dark mode

To choose a color scheme, put an `slds-color-scheme--*` class on `<body>`:

```html
<body class="slds-color-scheme--system">
	...
</body>
```

| Class                       | Color scheme                                      |
| --------------------------- | ------------------------------------------------- |
| `slds-color-scheme--system` | Follows the operating system's light/dark setting |
| `slds-color-scheme--light`  | Always light                                      |
| `slds-color-scheme--dark`   | Always dark                                       |

The SLDS 2 stylesheet switches its color tokens based on that class, so the components follow it without any extra props. The Storybook theme toolbar works the same way; see `.storybook/preview-decorator.js`.

### Icons

Icons load from external SVG sprite files. Set the sprite folder with `<IconSettings>`:

```tsx
import ReactDOM from 'react-dom/client';
import IconSettings from '@salesforce/design-system-react/components/icon-settings';

ReactDOM.createRoot(document.getElementById('root')!).render(
	<IconSettings iconPath="/assets/icons">
		<App />
	</IconSettings>
);
```

The sprites ship in `@salesforce-ux/design-system`. Serve that folder from your app:

```javascript
// Express.js example
app.use(
	'/assets/icons',
	express.static('node_modules/@salesforce-ux/design-system/assets/icons/')
);
```

### Right-to-left

For a right-to-left language, set `dir="rtl"` on `<html>` and wrap the app in `<DirectionSettings>`:

```tsx
import ReactDOM from 'react-dom/client';
import { DirectionSettings } from '@salesforce/design-system-react';

// <html dir="rtl">
ReactDOM.createRoot(document.getElementById('root')!).render(
	<DirectionSettings direction="rtl">
		<App />
	</DirectionSettings>
);
```

`DirectionSettings` sets what the components compute in JavaScript: the Left and Right arrow keys in
the date picker and the color picker swatches, the placement of popups, and the `symbols-rtl.svg` icon
sprite. It does not read `dir`, so set both.

- **Layout:** the SLDS stylesheet is left-to-right only. For the layout to mirror, load a
  right-to-left build of it, for example one made with [rtlcss](https://rtlcss.com/).
- **One region:** a nested `<DirectionSettings direction="rtl">` makes only its children right-to-left.
  Set `dir="rtl"` on the root element of that region too.
- **User text:** the inputs pass native attributes to the input element, so give an input for text in
  an unknown language `dir="auto"`.

## Development

### Prerequisites

- Node.js 24 (the repo's `.nvmrc` pins the exact version)
- npm 10 or later

### Setup

```bash
git clone git@github.com:salesforce/design-system-react.git
cd design-system-react
nvm use
npm install
npx playwright install chromium   # for the real-browser test project
```

### Commands

| Command             | Description                                              |
| ------------------- | -------------------------------------------------------- |
| `npm run storybook` | Start Storybook at http://localhost:6007                 |
| `npm test -- --run` | Run all tests once (a bare `npm test` starts watch mode) |
| `npm run lint`      | Lint all files                                           |
| `npm run typecheck` | TypeScript type checking                                 |
| `npm run build`     | Build the library                                        |
| `npm run test:ci`   | Run what CI runs: typecheck, tests, build, and lint      |

[CONTRIBUTING.md](CONTRIBUTING.md) covers the full workflow, and [AGENTS.md](AGENTS.md) lists the commands and pitfalls in one place.

### Tech Stack

- **Build**: [Vite](https://vite.dev/)
- **Testing**: [Vitest](https://vitest.dev/) + [React Testing Library](https://testing-library.com/react), with a Playwright-driven browser project
- **Documentation**: [Storybook 10](https://storybook.js.org/)
- **Language**: TypeScript (strict mode)

## Accessibility

Components are built to WCAG 2.1 AA:

- Automated testing with axe-core
- Keyboard navigation support
- Screen reader compatibility (JAWS, NVDA, VoiceOver)
- ARIA attributes and roles

## Security

Please report any security issues to [security@salesforce.com](mailto:security@salesforce.com).

## Contributing

Please read [CONTRIBUTING.md](CONTRIBUTING.md) before submitting pull requests.

## Got Feedback?

- **Questions**: Post on [StackOverflow](https://stackoverflow.com/questions/tagged/design-system-react) with the `design-system-react` tag
- **Bugs**: Create a [GitHub Issue](https://github.com/salesforce/design-system-react/issues). Please include the package version and whether you're on `@rc` or `@latest`.

## License

- Source code: [BSD 3-Clause](https://git.io/sfdc-license)
- Icons and images: [Creative Commons Attribution-NoDerivatives 4.0](https://github.com/salesforce/licenses/blob/master/LICENSE-icons-images.txt)
- Salesforce Sans font: [Font License](https://github.com/salesforce/licenses/blob/master/LICENSE-font.txt)
