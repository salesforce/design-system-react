import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { playwright } from '@vitest/browser-playwright';
import path from 'path';
import { fileURLToPath } from 'url';
import { packageSourceAlias } from './package-source-alias';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const aliasEntries = [
	...packageSourceAlias,
	{ find: '~', replacement: path.resolve(__dirname, './') },
	{ find: '@components', replacement: path.resolve(__dirname, './components') },
	{ find: '@utilities', replacement: path.resolve(__dirname, './utilities') },
	{ find: '@types', replacement: path.resolve(__dirname, './types') },
];

const resolve = {
	// Force a single copy of React/ReactDOM, even if a dependency brings its own.
	dedupe: ['react', 'react-dom'],
	alias: aliasEntries,
};

export default defineConfig({
	plugins: [react()],
	resolve,
	test: {
		// `default` and, on GitHub Actions, `github-actions` are what Vitest uses
		// when no reporter is set; the console reporter lists unexpected console
		// output and fails the run past its budget.
		reporters: [
			'default',
			...(process.env.GITHUB_ACTIONS === 'true' ? ['github-actions'] : []),
			'./scripts/vitest-console-reporter.ts',
			'./scripts/vitest-coverage-reporter.ts',
		],
		// Coverage counts the runtime code only, and every file in it: a file
		// that no test loads counts as 0%. Scripts and lint rules are outside
		// this number, but each one still needs a test (see "Coverage
		// Expectations" in docs/codebase-overview.md).
		coverage: {
			provider: 'v8',
			reporter: ['text', 'json', 'json-summary', 'html'],
			include: [
				'components/**/*.{ts,tsx,js,jsx}',
				'utilities/**/*.{ts,tsx,js,jsx}',
			],
			exclude: [
				'**/__docs__/**',
				'**/__examples__/**',
				'**/__tests__/**',
				'**/*.type-test.tsx',
				'**/*.d.ts',
				'**/*.json',
				'utilities/sample-data/**',
			],
			// The floor, like `maxWarnings` in scripts/vitest-console-reporter.ts:
			// `npm run test:ci` fails when a metric is below it. Raise it as
			// coverage goes up. Lower it only in a PR that removes tested code,
			// and say why in the PR body. ROADMAP.md has an item to raise it
			// once the release-candidate deprecations are removed.
			thresholds: {
				lines: 89,
				statements: 89,
				functions: 86,
				branches: 81,
			},
		},
		// Two projects:
		//  - `unit`    : the fast jsdom suite (the vast majority of tests).
		//  - `browser` : a small suite of `*.browser.test.*` files that need a real
		//                browser — focus traversal and text-truncation measurement
		//                — which jsdom cannot provide.
		projects: [
			{
				extends: true,
				test: {
					name: 'unit',
					globals: true,
					environment: 'jsdom',
					setupFiles: './vitest.setup.ts',
					include: [
						'components/**/__tests__/*.{test,spec}.{ts,tsx,js,jsx}',
						'utilities/**/__tests__/*.{test,spec}.{ts,tsx,js,jsx}',
					],
					// Browser-only specs live alongside as `*.browser.test.*`; keep
					// them out of the jsdom run.
					exclude: [
						'**/node_modules/**',
						'**/dist/**',
						'**/*.browser.test.{ts,tsx,js,jsx}',
					],
				},
			},
			{
				extends: true,
				// Node-only tests for repo tooling in `scripts/` (they spawn git) and
				// the local lint rules in `eslint-rules/`.
				test: {
					name: 'scripts',
					environment: 'node',
					include: [
						'scripts/__tests__/*.test.mjs',
						'eslint-rules/__tests__/*.test.mjs',
					],
					testTimeout: 30000,
				},
			},
			{
				extends: true,
				// Pre-bundle the component runtime deps so the browser optimizer does
				// not discover them mid-run and reload the page (which flakes tests).
				optimizeDeps: {
					include: [
						'react',
						'react-dom',
						'react-dom/client',
						'react/jsx-dev-runtime',
						'@floating-ui/dom',
						'classnames',
						'dequal',
						'nanoid',
						'prop-types',
						'react-modal',
						'warning',
						'lodash.reject',
						'memoize-one',
					],
				},
				test: {
					name: 'browser',
					globals: true,
					setupFiles: './vitest.setup.browser.ts',
					include: ['components/**/__tests__/*.browser.test.{ts,tsx,js,jsx}'],
					exclude: ['**/node_modules/**', '**/dist/**'],
					browser: {
						enabled: true,
						provider: playwright(),
						headless: true,
						instances: [{ browser: 'chromium' }],
					},
				},
			},
		],
	},
});
