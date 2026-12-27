/*
 * Delete the internal `.d.ts` files that no public declaration needs.
 *
 * `tsc -p tsconfig.dts.json` emits a declaration for every source file in the
 * program, including all of `utilities/`, all of `components/utilities/` and
 * every `private/` folder. Those folders are blocked in the package `exports` map, so they are not entry
 * points, but a public declaration may still import one by relative path (a
 * `displayName` constant from `utilities/constants`, a private subcomponent's
 * type). Those files have to stay for the public types to resolve. Every other
 * internal declaration is deleted, with its `.d.ts.map`, so the package ships
 * no types for internals that nothing public uses.
 *
 * "Public" is every non-internal `.d.ts` under `dist/types/components/` (the
 * root barrel and every file a `./components/*` subpath can reach); TypeScript
 * follows their imports, so whatever it loads from `dist/types/` is kept.
 *
 * Run after `build:types` and before `build:shims` (`npm run build` does).
 */
import { globSync, rmSync } from 'fs';
import { join } from 'path';
import { fileURLToPath } from 'url';
import ts from 'typescript';
import { isMain } from './is-main';

const INTERNAL_RE =
	/^(utilities\/|components\/utilities\/|.*\/private\/|.*check-props\.d\.ts$)/;

/**
 * Delete the unneeded internal declarations under `typesRoot` (`dist/types`
 * in the build; a temp dir for `api-report.ts`). Returns how many were
 * removed and how many were kept.
 */
export const pruneInternalTypes = (
	typesRoot: string
): { removed: number; kept: number } => {
	const rootDir = join(typesRoot, '/');
	const all = globSync('**/*.d.ts', { cwd: rootDir });
	const publicFiles = all
		.filter((file) => file.startsWith('components/') && !INTERNAL_RE.test(file))
		.map((file) => join(rootDir, file));

	const program = ts.createProgram(publicFiles, {
		module: ts.ModuleKind.Preserve,
		moduleResolution: ts.ModuleResolutionKind.Bundler,
		jsx: ts.JsxEmit.ReactJSX,
		noEmit: true,
		skipLibCheck: true,
		types: [],
	});
	const needed = new Set(
		program
			.getSourceFiles()
			.map((sourceFile) => sourceFile.fileName)
			.filter((file) => file.startsWith(rootDir))
			.map((file) => file.slice(rootDir.length))
	);

	let removed = 0;
	for (const file of all) {
		if (!INTERNAL_RE.test(file) || needed.has(file)) continue;
		rmSync(join(rootDir, file));
		rmSync(join(rootDir, `${file}.map`), { force: true });
		removed += 1;
	}
	const kept = all.filter(
		(file) => INTERNAL_RE.test(file) && needed.has(file)
	).length;
	return { removed, kept };
};

const main = () => {
	const root = fileURLToPath(new URL('..', import.meta.url));
	const { removed, kept } = pruneInternalTypes(join(root, 'dist/types'));
	// eslint-disable-next-line no-console
	console.log(
		`prune-internal-types: removed ${removed} internal declaration(s); kept ${kept} that public declarations import.`
	);
};

if (isMain(import.meta.url)) main();
