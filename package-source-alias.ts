/*
 * Resolve the package name to the source in Storybook and Vitest, so
 * `__examples__` recipes import `@salesforce/design-system-react/components/x`
 * as an app does, and the same file runs in the repo. The library build
 * (vite.config.ts) leaves this out: there the package name stays external.
 *
 * Without the alias, the package's own `exports` would resolve the name to
 * `dist/`, and a recipe would test the last build instead of the source.
 */
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.dirname(fileURLToPath(import.meta.url));

export const packageSourceAlias = [
	{
		find: /^@salesforce\/design-system-react\/components\/(.*)$/,
		replacement: `${path.join(root, 'components')}/$1`,
	},
	{
		find: /^@salesforce\/design-system-react$/,
		replacement: path.join(root, 'components/index.ts'),
	},
];
