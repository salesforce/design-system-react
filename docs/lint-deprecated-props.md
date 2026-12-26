# Catch deprecated props with ESLint

11.0.0 has no deprecated props: it removed the ones the release candidates deprecated, and the [migration guide](migration-v11.md) lists each replacement. After 11.0.0, a prop is deprecated for at least one minor release before a major release removes it. It still type-checks, it logs a development warning once, and the published `.d.ts` tags it `@deprecated` with its replacement. `@typescript-eslint/no-deprecated` turns that tag into a lint error. That matters for coding agents: they read `tsc` and lint output, not the editor strikethrough or the browser console.

Add the rule to your flat config. `configs.base` registers the parser and plugin, and the rule needs type information, so turn on the project service:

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

If your config already sets up `typescript-eslint` with type information, you only need the rule line. For `.js`/`.jsx` files, add them to `files` and set `allowJs` in your tsconfig. A use of a deprecated prop then reports the replacement, for example:

```text
error  `oldProp` is deprecated. Use `newProp` instead.  @typescript-eslint/no-deprecated
```

Use `'warn'` instead of `'error'` while you migrate an existing codebase.
