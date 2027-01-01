/*
 * Helpers shared by the package checks: `check-package-exports.mjs` (against
 * the built `dist/`) and `check-packed-install.ts` (against the `npm pack`
 * tarball installed into fixture consumers).
 *
 * Entry points are listed from the source tree, not from `dist/` or the
 * tarball, so a module the build or the `files` field drops is reported
 * rather than silently skipped.
 */
import { existsSync, globSync, readdirSync } from 'fs';
import { join } from 'path';
import ts from 'typescript';

const INDEX_RE = /^index\.(js|jsx|ts|tsx)$/;
const SOURCE_RE = /\.(js|jsx|ts|tsx)$/;
export const IGNORED = [
	'**/__tests__/**',
	'**/__docs__/**',
	'**/__examples__/**',
];

const hasIndex = (dir: string) =>
	existsSync(dir) && readdirSync(dir).some((file) => INDEX_RE.test(file));

/** `components/accordion/panel.tsx` -> `components/accordion/panel` */
export const toSubpath = (file: string) =>
	file.replace(SOURCE_RE, '').replace(/\.d$/, '');

/** Every `components/<name>` folder with an `index` (a bare-directory import) */
export const componentDirSubpaths = (root: string): string[] =>
	readdirSync(join(root, 'components'), { withFileTypes: true })
		.filter(
			(entry) =>
				entry.isDirectory() && hasIndex(join(root, 'components', entry.name))
		)
		.map((entry) => `components/${entry.name}`);

/**
 * Every public `components/utilities/<name>` folder with an `index` (a
 * bare-directory import, such as `UNSAFE_direction`). `components/utilities`
 * has no `index` of its own, and its `private/` folder is internal.
 */
export const utilityDirSubpaths = (root: string): string[] =>
	readdirSync(join(root, 'components/utilities'), { withFileTypes: true })
		.filter(
			(entry) =>
				entry.isDirectory() &&
				entry.name !== 'private' &&
				hasIndex(join(root, 'components/utilities', entry.name))
		)
		.map((entry) => `components/utilities/${entry.name}`);

type ExportsMap = Record<string, unknown>;

/**
 * How an import that must fail fails: `blocked` when the `exports` map
 * blocks it with `null` (`ERR_PACKAGE_PATH_NOT_EXPORTED`), `missing` when a
 * pattern maps it to a file the build does not emit (`ERR_MODULE_NOT_FOUND`
 * in ESM, `MODULE_NOT_FOUND` in CJS).
 */
export type BlockedReason = 'blocked' | 'missing';

/**
 * The `components/utilities` imports that must fail, from the source module
 * subpaths (`componentFileSubpaths`): every module and folder under a
 * `private/` folder there (`blocked`), and each module of
 * `components/utilities/private` at its old path, directly under
 * `components/utilities`. An old path is `missing`, unless a `null` entry
 * of `exportsMap` blocks it (`utility-icon/check-props`). A folder with an
 * `index` is listed as the bare folder too.
 */
export const blockedUtilitySubpaths = (
	fileSubpaths: string[],
	exportsMap: ExportsMap
): Map<string, BlockedReason> => {
	const result = new Map<string, BlockedReason>();
	const add = (subpath: string, reason: BlockedReason) => {
		result.set(subpath, reason);
		if (subpath.endsWith('/index')) {
			result.set(subpath.slice(0, -'/index'.length), reason);
		}
	};
	const privateDir = 'components/utilities/private/';
	for (const subpath of fileSubpaths) {
		if (!subpath.startsWith('components/utilities/')) continue;
		if (!subpath.includes('/private/')) continue;
		add(subpath, 'blocked');
		if (subpath.startsWith(privateDir)) {
			const oldPath = `components/utilities/${subpath.slice(privateDir.length)}`;
			add(
				oldPath,
				matchExport(exportsMap, `./${oldPath}`) === null ? 'blocked' : 'missing'
			);
		}
	}
	if (result.size) result.set('components/utilities/private', 'blocked');
	return new Map([...result].sort(([a], [b]) => a.localeCompare(b)));
};

/**
 * Every source module under `components/` as a subpath, including internals
 * (`private/`, `check-props`); the `exports` map decides which are public.
 */
export const componentFileSubpaths = (root: string): string[] =>
	globSync('components/**/*.{js,jsx,ts,tsx}', {
		cwd: root,
		exclude: [...IGNORED, '**/*.d.ts'],
	}).map(toSubpath);

/**
 * The `exports` key that `subpath` (`./components/x`) matches, with Node's
 * precedence: an exact key wins, then the pattern key with the longest prefix
 * before its `*`, then the longest key. `undefined` means no key matches.
 */
export const matchExportKey = (
	exportsMap: ExportsMap,
	subpath: string
): string | undefined => {
	if (!subpath.includes('*') && Object.hasOwn(exportsMap, subpath)) {
		return subpath;
	}
	let best: string | undefined;
	for (const key of Object.keys(exportsMap)) {
		const star = key.indexOf('*');
		if (star === -1 || key.indexOf('*', star + 1) !== -1) continue;
		const prefix = key.slice(0, star);
		const suffix = key.slice(star + 1);
		if (
			subpath.length >= key.length &&
			subpath.startsWith(prefix) &&
			subpath.endsWith(suffix)
		) {
			const bestStar = best?.indexOf('*') ?? -1;
			if (
				best === undefined ||
				star > bestStar ||
				(star === bestStar && key.length > best.length)
			) {
				best = key;
			}
		}
	}
	return best;
};

/**
 * The `exports` target for `subpath` (`./components/x`); see
 * `matchExportKey`. `null` means the subpath is blocked; `undefined` means no
 * key matches.
 */
export const matchExport = (
	exportsMap: ExportsMap,
	subpath: string
): unknown => {
	const key = matchExportKey(exportsMap, subpath);
	return key === undefined ? undefined : exportsMap[key];
};

/**
 * Every importable specifier of the package: each exact `exports` key that is
 * not blocked, and each candidate subpath a pattern key exports. JSON keys
 * (`./package.json`) are left out: they are not modules.
 */
export const entryPointSpecifiers = (
	pkg: string,
	exportsMap: ExportsMap,
	candidates: string[]
): string[] => {
	const subpaths = new Set<string>();
	for (const key of Object.keys(exportsMap)) {
		if (!key.includes('*') && exportsMap[key] !== null) subpaths.add(key);
	}
	for (const candidate of candidates) {
		const subpath = `./${candidate}`;
		const target = matchExport(exportsMap, subpath);
		if (target !== null && target !== undefined) subpaths.add(subpath);
	}
	return [...subpaths]
		.filter((subpath) => !subpath.endsWith('.json'))
		.map((subpath) => (subpath === '.' ? pkg : `${pkg}/${subpath.slice(2)}`))
		.sort();
};

/**
 * Names a module exports as runtime values: the names that some export path
 * without `type` reaches. A name that arrives only through `export type *` or
 * `export type { … }` is type-only for consumers, even when it names a value.
 * The checker's symbols do not record this for `export *` (a star export
 * yields the target symbol, not an alias), so walk the declarations.
 */
const runtimeExportNames = (
	sourceFile: ts.SourceFile,
	options: ts.CompilerOptions,
	getSourceFile: (fileName: string) => ts.SourceFile | undefined,
	cache = new Map<string, Set<string>>()
): Set<string> => {
	const file = sourceFile.fileName;
	const cached = cache.get(file);
	if (cached) return cached;
	const names = new Set<string>();
	cache.set(file, names);
	const resolveFrom = (specifier: string) =>
		ts.resolveModuleName(specifier, file, options, ts.sys).resolvedModule
			?.resolvedFileName;
	for (const statement of sourceFile.statements) {
		if (ts.isExportDeclaration(statement)) {
			if (statement.isTypeOnly) continue;
			const clause = statement.exportClause;
			if (!clause) {
				const specifier = statement.moduleSpecifier;
				if (!specifier || !ts.isStringLiteral(specifier)) continue;
				const targetFile = resolveFrom(specifier.text);
				const target = targetFile && getSourceFile(targetFile);
				if (!target) continue;
				for (const name of runtimeExportNames(
					target,
					options,
					getSourceFile,
					cache
				)) {
					if (name !== 'default') names.add(name);
				}
			} else if (ts.isNamedExports(clause)) {
				for (const element of clause.elements) {
					if (!element.isTypeOnly) names.add(element.name.text);
				}
			} else {
				names.add(clause.name.text);
			}
		} else if (ts.isExportAssignment(statement)) {
			names.add('default');
		} else if (ts.canHaveModifiers(statement)) {
			const modifiers = ts.getModifiers(statement);
			if (!modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)) {
				continue;
			}
			if (ts.isVariableStatement(statement)) {
				for (const decl of statement.declarationList.declarations) {
					if (ts.isIdentifier(decl.name)) names.add(decl.name.text);
				}
			} else if (
				modifiers.some((m) => m.kind === ts.SyntaxKind.DefaultKeyword)
			) {
				names.add('default');
			} else if (
				'name' in statement &&
				statement.name &&
				ts.isIdentifier(statement.name as ts.Node)
			) {
				names.add((statement.name as ts.Identifier).text);
			}
		}
	}
	return names;
};

/**
 * The value (non-type-only) export names a module's types declare. A name that
 * reaches the module only through `export type` is not counted, and neither is
 * a re-export whose target doesn't resolve: it aliases TypeScript's
 * declaration-less `unknown` symbol, which carries a value flag.
 */
export const valueExportNames = (
	program: ts.Program,
	sourceFile: ts.SourceFile | undefined
): string[] => {
	if (!sourceFile) return [];
	const checker = program.getTypeChecker();
	const moduleSymbol = checker.getSymbolAtLocation(sourceFile);
	const runtimeNames = runtimeExportNames(
		sourceFile,
		program.getCompilerOptions(),
		(fileName) => program.getSourceFile(fileName)
	);
	return (moduleSymbol ? checker.getExportsOfModule(moduleSymbol) : [])
		.filter((symbol) => {
			if (!runtimeNames.has(symbol.getName())) return false;
			const target =
				symbol.flags & ts.SymbolFlags.Alias
					? checker.getAliasedSymbol(symbol)
					: symbol;
			return target.declarations?.length && target.flags & ts.SymbolFlags.Value;
		})
		.map((symbol) => symbol.getName());
};

/**
 * A TypeScript consumer that imports every specifier as a namespace and uses
 * each, so an unresolved or broken import is a type error.
 */
export const typesFixtureSource = (specs: string[]): string =>
	specs
		.map((spec, i) => `import * as entry${i} from '${spec}';`)
		.concat(
			'',
			`export const entries = [${specs.map((_, i) => `entry${i}`).join(', ')}];`,
			''
		)
		.join('\n');

/**
 * A runtime consumer that loads every specifier in `expected` with `import()`
 * (ESM) or `require()` (CJS) and checks each has the value exports its types
 * declare. It prints a JSON array of failures.
 */
export const runtimeFixtureSource = (
	kind: 'esm' | 'cjs',
	expected: Record<string, string[]>
): string => {
	const load = kind === 'esm' ? 'await import(spec)' : 'require(spec)';
	return `const expected = ${JSON.stringify(expected, null, '\t')};
const failures = [];
for (const [spec, names] of Object.entries(expected)) {
	let mod;
	try {
		mod = ${load};
	} catch (error) {
		failures.push(\`\${spec}: ${kind.toUpperCase()} load failed: \${String(error.message).split('\\n')[0]}\`);
		continue;
	}
	const missing = names.filter((name) => mod[name] === undefined);
	if (missing.length) {
		failures.push(\`\${spec}: ${kind.toUpperCase()} is missing exports declared in its types: \${missing.join(', ')}\`);
	}
}
process.stdout.write(JSON.stringify(failures));
`;
};

/**
 * A runtime consumer that loads every specifier in `expected` with `import()`
 * (ESM) or `require()` (CJS), each of which must fail as its
 * `BlockedReason` says. It prints a JSON array of failures: a specifier that
 * loads, or that fails with any other error code.
 */
export const blockedRuntimeFixtureSource = (
	kind: 'esm' | 'cjs',
	expected: Map<string, BlockedReason>
): string => {
	const load = kind === 'esm' ? 'await import(spec)' : 'require(spec)';
	const codes: Record<BlockedReason, string[]> = {
		blocked: ['ERR_PACKAGE_PATH_NOT_EXPORTED'],
		missing: [kind === 'esm' ? 'ERR_MODULE_NOT_FOUND' : 'MODULE_NOT_FOUND'],
	};
	const specs = Object.fromEntries(
		[...expected].map(([spec, reason]) => [spec, codes[reason]])
	);
	return `const specs = ${JSON.stringify(specs, null, '\t')};
const failures = [];
for (const [spec, codes] of Object.entries(specs)) {
	try {
		${load};
		failures.push(\`\${spec}: ${kind.toUpperCase()} loads a blocked entry point\`);
	} catch (error) {
		if (!codes.includes(error.code)) {
			failures.push(\`\${spec}: ${kind.toUpperCase()} failed with \${error.code ?? error.message}, not \${codes.join(' or ')}\`);
		}
	}
}
process.stdout.write(JSON.stringify(failures));
`;
};
