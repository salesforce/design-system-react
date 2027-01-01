/*
 * Unit tests for the pure helpers in scripts/package-entry-points.ts, shared
 * by `check-packed-install.ts` (`npm run test:packed`) and
 * `check-package-exports.mjs`.
 */
import { spawnSync } from 'child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';
import { describe, expect, it } from 'vitest';

import {
	blockedRuntimeFixtureSource,
	blockedUtilitySubpaths,
	entryPointSpecifiers,
	matchExport,
	runtimeFixtureSource,
	typesFixtureSource,
	utilityDirSubpaths,
} from '../package-entry-points.ts';

const target = (name) => ({ import: `./dist/es/${name}.js` });
const exportsMap = {
	'.': target('components/index'),
	'./components': target('components/index'),
	'./components/*': target('components/*'),
	'./components/*check-props': null,
	'./components/card/private': null,
	'./components/card/private/*': null,
	'./package.json': './package.json',
};

describe('matchExport', () => {
	it('prefers an exact key', () => {
		expect(matchExport(exportsMap, './components')).toBe(
			exportsMap['./components']
		);
	});

	it('matches a pattern key', () => {
		expect(matchExport(exportsMap, './components/menu-list/list')).toBe(
			exportsMap['./components/*']
		);
	});

	it('prefers the pattern with the longest prefix, as Node does', () => {
		expect(matchExport(exportsMap, './components/card/private/x')).toBeNull();
	});

	it('applies a pattern with a suffix', () => {
		expect(
			matchExport(exportsMap, './components/radio/check-props')
		).toBeNull();
		expect(matchExport(exportsMap, './components/radio/index')).toBe(
			exportsMap['./components/*']
		);
	});

	it('returns undefined when no key matches', () => {
		expect(matchExport(exportsMap, './utilities/key-code')).toBeUndefined();
	});
});

describe('entryPointSpecifiers', () => {
	it('lists exact keys and the candidates a pattern exports, without blocked or JSON paths', () => {
		expect(
			entryPointSpecifiers('pkg', exportsMap, [
				'components/button',
				'components/menu-list/list',
				'components/card/private/header',
				'components/radio/check-props',
				'utilities/key-code',
			])
		).toEqual([
			'pkg',
			'pkg/components',
			'pkg/components/button',
			'pkg/components/menu-list/list',
		]);
	});
});

describe('utilityDirSubpaths', () => {
	it('lists the public components/utilities folders with an index, not private/', () => {
		const root = mkdtempSync(join(tmpdir(), 'package-entry-points-test-'));
		try {
			const touch = (file) => {
				mkdirSync(join(root, file, '..'), { recursive: true });
				writeFileSync(join(root, file), '');
			};
			touch('components/utilities/UNSAFE_direction/index.tsx');
			touch('components/utilities/private/pill/index.tsx');
			touch('components/utilities/no-index/helper.ts');
			touch('components/utilities/README.md');
			expect(utilityDirSubpaths(root)).toEqual([
				'components/utilities/UNSAFE_direction',
			]);
		} finally {
			rmSync(root, { recursive: true, force: true });
		}
	});
});

describe('blockedUtilitySubpaths', () => {
	it('blocks every private module, and lists each utilities/private module at its old path', () => {
		expect(
			Object.fromEntries(
				blockedUtilitySubpaths(
					[
						'components/button/index',
						'components/card/private/header',
						'components/utilities/UNSAFE_direction/index',
						'components/utilities/UNSAFE_direction/private/language-direction',
						'components/utilities/private/text-content',
						'components/utilities/private/utility-icon/check-props',
						'components/utilities/private/utility-icon/index',
					],
					exportsMap
				)
			)
		).toEqual({
			'components/utilities/UNSAFE_direction/private/language-direction':
				'blocked',
			'components/utilities/private': 'blocked',
			'components/utilities/private/text-content': 'blocked',
			'components/utilities/private/utility-icon/check-props': 'blocked',
			'components/utilities/private/utility-icon': 'blocked',
			'components/utilities/private/utility-icon/index': 'blocked',
			'components/utilities/text-content': 'missing',
			// `./components/*check-props` blocks the old path too.
			'components/utilities/utility-icon/check-props': 'blocked',
			'components/utilities/utility-icon': 'missing',
			'components/utilities/utility-icon/index': 'missing',
		});
	});

	it('is empty when components/utilities has no private module', () => {
		expect(
			blockedUtilitySubpaths(
				['components/utilities/UNSAFE_direction/index'],
				exportsMap
			).size
		).toBe(0);
	});
});

describe('fixture sources', () => {
	it('imports and uses every specifier in the TypeScript fixture', () => {
		expect(typesFixtureSource(['a', 'b/c'])).toBe(
			"import * as entry0 from 'a';\n" +
				"import * as entry1 from 'b/c';\n" +
				'\n' +
				'export const entries = [entry0, entry1];\n'
		);
	});

	it.each([
		['esm', 'await import(spec)'],
		['cjs', 'require(spec)'],
	])('loads each entry point with the %s loader', (kind, load) => {
		const source = runtimeFixtureSource(kind, { a: ['default'] });
		expect(source).toContain(`mod = ${load};`);
		expect(source).toContain('"a": [\n\t\t"default"\n\t]');
	});

	it.each(['esm', 'cjs'])(
		'reports a blocked import that loads or fails with the wrong code (%s)',
		(kind) => {
			const dir = mkdtempSync(join(tmpdir(), 'package-entry-points-test-'));
			try {
				// `fixture-pkg` blocks `./blocked`, exports `./*` to files, and has
				// `./loads`; `./missing` maps to a file that does not exist.
				const pkgDir = join(dir, 'node_modules/fixture-pkg');
				mkdirSync(pkgDir, { recursive: true });
				writeFileSync(
					join(pkgDir, 'package.json'),
					JSON.stringify({
						name: 'fixture-pkg',
						exports: { './blocked': null, './*': './*.js' },
					})
				);
				writeFileSync(join(pkgDir, 'loads.js'), 'module.exports = {};\n');
				const type = kind === 'esm' ? 'module' : 'commonjs';
				writeFileSync(join(dir, 'package.json'), JSON.stringify({ type }));
				const source = blockedRuntimeFixtureSource(
					kind,
					new Map([
						['fixture-pkg/blocked', 'blocked'],
						['fixture-pkg/missing', 'missing'],
						['fixture-pkg/loads', 'missing'],
						['fixture-pkg/also-missing', 'blocked'],
					])
				);
				writeFileSync(join(dir, 'blocked.js'), source);
				const result = spawnSync(process.execPath, ['blocked.js'], {
					cwd: dir,
					encoding: 'utf8',
				});
				expect(result.status).toBe(0);
				const upper = kind.toUpperCase();
				const missingCode =
					kind === 'esm' ? 'ERR_MODULE_NOT_FOUND' : 'MODULE_NOT_FOUND';
				expect(JSON.parse(result.stdout)).toEqual([
					`fixture-pkg/loads: ${upper} loads a blocked entry point`,
					`fixture-pkg/also-missing: ${upper} failed with ${missingCode}, not ERR_PACKAGE_PATH_NOT_EXPORTED`,
				]);
			} finally {
				rmSync(dir, { recursive: true, force: true });
			}
		}
	);
});
