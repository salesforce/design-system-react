/*
 * Regression test for scripts/is-main.ts: a script started through a
 * symlinked path must still run its main(). The old
 * `import.meta.url === pathToFileURL(process.argv[1]).href` guard was false
 * there, so prune-internal-types.ts did nothing and exited 0.
 */
import { spawnSync } from 'child_process';
import { mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'fs';
import { tmpdir } from 'os';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

const repo = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const TSX = join(repo, 'node_modules', '.bin', 'tsx');

describe('isMain', () => {
	let dir;
	beforeEach(() => {
		dir = mkdtempSync(join(tmpdir(), 'is-main-'));
		writeFileSync(
			join(dir, 'entry.ts'),
			`import { isMain } from ${JSON.stringify(join(repo, 'scripts', 'is-main.ts'))};\n` +
				"console.log(isMain(import.meta.url) ? 'main' : 'imported');\n"
		);
		symlinkSync(dir, join(dir, '..', `${dir.split('/').pop()}-link`));
	});
	afterEach(() => {
		rmSync(`${dir}-link`, { force: true });
		rmSync(dir, { recursive: true, force: true });
	});

	const run = (path) =>
		spawnSync(TSX, [path], { encoding: 'utf8' }).stdout.trim();

	it('is true for the started script', () => {
		expect(run(join(dir, 'entry.ts'))).toBe('main');
	});

	it('is true when the script is started through a symlinked directory', () => {
		expect(run(join(`${dir}-link`, 'entry.ts'))).toBe('main');
	});

	it('is false when the module is imported by another script', () => {
		writeFileSync(join(dir, 'other.ts'), "import './entry.ts';\n");
		expect(run(join(dir, 'other.ts'))).toBe('imported');
	});
});
