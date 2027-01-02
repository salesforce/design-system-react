/*
 * Unit test for scripts/prune-internal-types.ts: it deletes the internal
 * declarations (`utilities/`, every `private/` folder, `check-props`) that no
 * public declaration imports, and keeps the rest.
 */
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'fs';
import { tmpdir } from 'os';
import { dirname, join } from 'path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { pruneInternalTypes } from '../prune-internal-types.ts';

let root;
const write = (file, content) => {
	mkdirSync(dirname(join(root, file)), { recursive: true });
	writeFileSync(join(root, file), content);
};

beforeEach(() => {
	root = mkdtempSync(join(tmpdir(), 'prune-internal-types-test-'));
});

afterEach(() => {
	rmSync(root, { recursive: true, force: true });
});

describe('pruneInternalTypes', () => {
	it('treats components/utilities/private as internal, and the other utilities as public', () => {
		write(
			'components/icon/index.d.ts',
			"export { default } from '../utilities/private/utility-icon';\n"
		);
		write(
			'components/utilities/private/utility-icon/index.d.ts',
			'declare const UtilityIcon: () => null;\nexport default UtilityIcon;\n'
		);
		write(
			'components/utilities/private/pill/index.d.ts',
			'export declare const Pill: () => null;\n'
		);
		write(
			'components/utilities/private/pill/index.d.ts.map',
			'{"version":3}\n'
		);
		write(
			'components/utilities/UNSAFE_direction/index.d.ts',
			"export type Direction = 'ltr' | 'rtl';\n"
		);
		write(
			'components/utilities/UNSAFE_direction/private/language-direction.d.ts',
			'export declare const LanguageDirection: () => null;\n'
		);
		write(
			'utilities/key-code.d.ts',
			'export declare const KEYS: Record<string, number>;\n'
		);

		expect(pruneInternalTypes(root)).toEqual({ removed: 3, kept: 1 });

		// Public: kept whether or not anything imports it.
		expect(existsSync(join(root, 'components/icon/index.d.ts'))).toBe(true);
		expect(
			existsSync(join(root, 'components/utilities/UNSAFE_direction/index.d.ts'))
		).toBe(true);
		// Internal, and a public declaration imports it: kept.
		expect(
			existsSync(
				join(root, 'components/utilities/private/utility-icon/index.d.ts')
			)
		).toBe(true);
		// Internal, and nothing public imports it: removed, with its map.
		expect(
			existsSync(join(root, 'components/utilities/private/pill/index.d.ts'))
		).toBe(false);
		expect(
			existsSync(join(root, 'components/utilities/private/pill/index.d.ts.map'))
		).toBe(false);
		expect(
			existsSync(
				join(
					root,
					'components/utilities/UNSAFE_direction/private/language-direction.d.ts'
				)
			)
		).toBe(false);
		expect(existsSync(join(root, 'utilities/key-code.d.ts'))).toBe(false);
	});
});
