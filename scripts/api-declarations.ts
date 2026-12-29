/*
 * Shared by `api-report.ts` (the committed `api/` snapshot) and
 * `api-compat.ts` (the breaking-change classifier): building the declarations
 * consumers get and deciding which of them are public.
 */
import { spawnSync } from 'child_process';
import { existsSync, readdirSync, readFileSync } from 'fs';
import { join, relative } from 'path';
import { fileURLToPath } from 'url';
import { emitNode16Types } from './emit-node16-types';
import { matchExportKey } from './package-entry-points';
import { pruneInternalTypes } from './prune-internal-types';

const repoRoot = fileURLToPath(new URL('..', import.meta.url));
const tsc = join(repoRoot, 'node_modules', '.bin', 'tsc');

export type ExportsMap = Record<string, unknown>;

/** Where `exports` targets put the declarations (`tsconfig.dts.json`'s `outDir`). */
const TYPES_DIR = './dist/types/';

/** The conditions TypeScript applies for an ESM consumer, in match order. */
const TYPE_CONDITIONS = new Set(['types', 'import', 'default']);

/** `project`'s `exports` map (empty when its `package.json` has none). */
export const readExports = (project: string): ExportsMap => {
	const file = join(project, 'package.json');
	if (!existsSync(file)) return {};
	const { exports } = JSON.parse(readFileSync(file, 'utf8')) as {
		exports?: unknown;
	};
	return exports && typeof exports === 'object' && !Array.isArray(exports)
		? { ...exports }
		: {};
};

/**
 * The declaration file a target resolves to for an ESM TypeScript consumer:
 * a string, or the first matching condition (`types`, `import`, `default`).
 */
export const typesTarget = (target: unknown): string | undefined => {
	if (typeof target === 'string') return target;
	if (!target || typeof target !== 'object' || Array.isArray(target)) {
		return undefined;
	}
	for (const [condition, value] of Object.entries(target)) {
		if (!TYPE_CONDITIONS.has(condition)) continue;
		const resolved = typesTarget(value);
		if (resolved !== undefined) return resolved;
	}
	return undefined;
};

/**
 * Resolve `specifier` (`./components/x`) through `exportsMap` to a declaration
 * path relative to the types root (`components/x.d.ts`), as Node and
 * TypeScript do: an exact key wins, then the most specific pattern key, and a
 * `null` target blocks the specifier. `undefined` when it is not exported or
 * its target is not under the types root.
 */
export const resolveExport = (
	exportsMap: ExportsMap,
	specifier: string
): string | undefined => {
	const key = matchExportKey(exportsMap, specifier);
	if (key === undefined) return undefined;
	let target = typesTarget(exportsMap[key]);
	if (target === undefined) return undefined;
	const star = key.indexOf('*');
	if (star !== -1) {
		const match = specifier.slice(
			star,
			specifier.length - (key.length - star - 1)
		);
		target = target.split('*').join(match);
	}
	return target.startsWith(TYPES_DIR)
		? target.slice(TYPES_DIR.length)
		: undefined;
};

/**
 * A predicate for "is this declaration file (relative to the types root) an
 * entry point?". A file is public when the specifier naming it
 * (`./components/x/y` for `components/x/y.d.ts`) resolves to it, or an exact
 * key (`.`, `./components`) does. Nothing else is: a file the `exports` map
 * doesn't reach, or blocks with `null`, is internal.
 */
export const createIsPublic = (
	exportsMap: ExportsMap
): ((file: string) => boolean) => {
	const exact = new Set(
		Object.keys(exportsMap)
			.filter((key) => !key.includes('*'))
			.map((key) => resolveExport(exportsMap, key))
			.filter((file) => file !== undefined)
	);
	return (file) =>
		file.endsWith('.d.ts') &&
		(exact.has(file) ||
			resolveExport(exportsMap, `./${file.replace(/\.d\.ts$/, '')}`) === file);
};

/** Every file under `dir`, as `/`-separated paths relative to it. */
export const walk = (dir: string, base = dir): string[] =>
	readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
		const path = join(dir, entry.name);
		if (entry.isDirectory()) return walk(path, base);
		return [relative(base, path).split('\\').join('/')];
	});

/**
 * Build `project`'s declarations into `outDir` as `npm run build` does:
 * `tsc -p tsconfig.dts.json`, then the prune of unneeded internals
 * (`prune-internal-types.ts`), then the explicit `.js` specifiers and `.d.cts`
 * twins (`emit-node16-types.ts`). The bare-directory shims
 * (`generate-entry-shims.mjs`) are left out: each only re-exports its
 * folder's `index`. Returns false (errors already printed) on failure.
 */
export const buildDeclarations = (project: string, outDir: string): boolean => {
	const emit = spawnSync(
		tsc,
		[
			'-p',
			join(project, 'tsconfig.dts.json'),
			'--outDir',
			outDir,
			'--declarationMap',
			'false',
		],
		{ cwd: project, stdio: 'inherit' }
	);
	if (emit.status !== 0) return false;
	pruneInternalTypes(outDir);
	const { unresolved } = emitNode16Types(outDir, (file) =>
		relative(outDir, file)
	);
	if (unresolved.length) {
		// eslint-disable-next-line no-console
		console.error(
			`${unresolved.length} relative import(s) name no declaration file:\n` +
				unresolved.map((line) => `  - ${line}`).join('\n')
		);
		return false;
	}
	return true;
};

/** `components/checkbox/index.d.ts` -> `components/checkbox` (its import path). */
export const subpath = (file: string): string =>
	file.replace(/\.d\.ts$/, '').replace(/\/index$/, '');

/** The `api/` file a declaration file is snapshotted in, e.g. `components/checkbox.api.d.ts`. */
export const reportFileOf = (file: string): string =>
	`${file
		.split('/')
		.slice(0, 2)
		.join('/')
		.replace(/\.d\.ts$/, '')}.api.d.ts`;
