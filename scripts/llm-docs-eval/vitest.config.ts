/*
 * Vitest config for grading LLM-docs eval answers (`scripts/llm-docs-eval.ts`).
 * It is not part of `npm test`: the main config's `include` globs do not match
 * this folder or the run folder.
 *
 * The run folder (`LLM_EVAL_RUN_DIR`) holds one folder per answer, each with
 * `Solution.tsx` and the task's `check.test.tsx`, and a `node_modules` link
 * to this package. So `@salesforce/design-system-react` resolves through the
 * package `exports` to the built `dist/es`, as it does in a consumer app.
 */
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'url';

const runDir = process.env.LLM_EVAL_RUN_DIR;
if (!runDir) throw new Error('Set LLM_EVAL_RUN_DIR to the run folder.');

export default defineConfig({
	plugins: [react()],
	root: runDir,
	resolve: { dedupe: ['react', 'react-dom'] },
	test: {
		globals: true,
		environment: 'jsdom',
		include: ['**/check.test.tsx'],
		exclude: ['**/node_modules/**'],
		setupFiles: [fileURLToPath(new URL('./setup.ts', import.meta.url))],
		testTimeout: 20000,
	},
});
