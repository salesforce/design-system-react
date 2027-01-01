/*
 * Unit tests for the public-set helpers in scripts/api-declarations.ts, used
 * by `api-report.ts` (`npm run api:check`). The exports map has the shape of
 * the package's own.
 */
import { mkdtempSync, rmSync, writeFileSync } from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';
import { describe, expect, it } from 'vitest';

import {
	createIsPublic,
	readExports,
	resolveExport,
	typesTarget,
} from '../api-declarations.ts';

const target = (path) => ({
	import: {
		types: `./dist/types/${path}.d.ts`,
		default: `./dist/es/${path}.js`,
	},
	require: {
		types: `./dist/types/${path}.d.cts`,
		default: `./dist/cjs/${path}.cjs`,
	},
	default: `./dist/es/${path}.js`,
});

const exportsMap = {
	'.': target('components/index'),
	'./components': target('components/index'),
	'./components/*': target('components/*'),
	'./components/*check-props': null,
	'./components/*/private': null,
	'./components/card/private/*': null,
	'./components/utilities/UNSAFE_direction/private/*': null,
	'./components/utilities/private/*': null,
	'./package.json': './package.json',
};

const isPublic = createIsPublic(exportsMap);

describe('typesTarget', () => {
	it('takes the types condition under import', () => {
		expect(typesTarget(target('components/x'))).toBe(
			'./dist/types/components/x.d.ts'
		);
	});

	it('takes a plain string and skips conditions TypeScript does not apply here', () => {
		expect(typesTarget('./dist/types/a.d.ts')).toBe('./dist/types/a.d.ts');
		expect(typesTarget({ require: { types: './a.d.cts' } })).toBeUndefined();
		expect(typesTarget(null)).toBeUndefined();
	});
});

describe('resolveExport', () => {
	it('expands a pattern into the declaration path', () => {
		expect(resolveExport(exportsMap, './components/menu-list/list')).toBe(
			'components/menu-list/list.d.ts'
		);
	});

	it('resolves an exact key', () => {
		expect(resolveExport(exportsMap, '.')).toBe('components/index.d.ts');
	});

	it('returns undefined for a blocked, unexported or non-types target', () => {
		expect(
			resolveExport(exportsMap, './components/card/private/header')
		).toBeUndefined();
		expect(resolveExport(exportsMap, './utilities/key-code')).toBeUndefined();
		expect(resolveExport(exportsMap, './package.json')).toBeUndefined();
	});
});

describe('createIsPublic', () => {
	it('publishes what a wildcard reaches', () => {
		expect(isPublic('components/button/index.d.ts')).toBe(true);
		expect(isPublic('components/menu-list/list.d.ts')).toBe(true);
	});

	it('publishes the target of an exact key', () => {
		expect(
			createIsPublic({ '.': target('components/root') })('components/root.d.ts')
		).toBe(true);
		expect(isPublic('components/index.d.ts')).toBe(true);
	});

	it('blocks a file a null pattern matches', () => {
		expect(isPublic('components/radio/check-props.d.ts')).toBe(false);
		expect(isPublic('components/card/private/header.d.ts')).toBe(false);
	});

	it('lets a more specific null win over the wildcard', () => {
		expect(isPublic('components/utilities/private/dialog/index.d.ts')).toBe(
			false
		);
		expect(isPublic('components/utilities/private/dialog.d.ts')).toBe(false);
		expect(
			isPublic(
				'components/utilities/UNSAFE_direction/private/language-direction.d.ts'
			)
		).toBe(false);
		expect(isPublic('components/utilities/UNSAFE_direction/index.d.ts')).toBe(
			true
		);
	});

	it('leaves out what no key reaches, and non-.d.ts files', () => {
		expect(isPublic('utilities/key-code.d.ts')).toBe(false);
		expect(isPublic('types/component.d.ts')).toBe(false);
		expect(isPublic('components/button/index.d.cts')).toBe(false);
	});
});

describe('readExports', () => {
	it('reads the map, and is empty without one', () => {
		const dir = mkdtempSync(join(tmpdir(), 'api-declarations-test-'));
		try {
			expect(readExports(dir)).toEqual({});
			writeFileSync(join(dir, 'package.json'), JSON.stringify({ name: 'x' }));
			expect(readExports(dir)).toEqual({});
			writeFileSync(
				join(dir, 'package.json'),
				JSON.stringify({ exports: { '.': './a.js' } })
			);
			expect(readExports(dir)).toEqual({ '.': './a.js' });
		} finally {
			rmSync(dir, { recursive: true, force: true });
		}
	});
});
