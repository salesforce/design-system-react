/*
 * End-to-end test for scripts/docs-latest.ts (`npm run docs-latest`).
 *
 * Runs the real script against throwaway git repos: a local bare repo named
 * `salesforce/design-system-react.git` stands in for `origin`. Nothing real is
 * pushed.
 */
import { spawnSync } from 'child_process';
import {
	copyFileSync,
	mkdirSync,
	mkdtempSync,
	rmSync,
	writeFileSync,
} from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';
import { fileURLToPath } from 'url';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

const SCRIPT = fileURLToPath(new URL('../docs-latest.ts', import.meta.url));
const TSX = fileURLToPath(
	new URL('../../node_modules/.bin/tsx', import.meta.url)
);

let tmp;
let origin;
let work;
let env;

const sh = (cwd, cmd, args) => {
	const r = spawnSync(cmd, args, { cwd, encoding: 'utf8', env });
	if (r.status !== 0)
		throw new Error(`${cmd} ${args.join(' ')} failed:\n${r.stderr}`);
	return r.stdout.trim();
};
const git = (...args) => sh(work, 'git', args);
const remoteSha = (ref) => sh(origin, 'git', ['rev-parse', ref]);
const hasBranch = () =>
	spawnSync('git', ['rev-parse', '--verify', '--quiet', 'docs-latest'], {
		cwd: origin,
		env,
	}).status === 0;

const docsLatest = (...args) => {
	const r = spawnSync(TSX, ['scripts/docs-latest.ts', ...args], {
		cwd: work,
		encoding: 'utf8',
		env,
	});
	return { status: r.status, stdout: r.stdout, stderr: r.stderr };
};

/** Commit package.json at `version`, tag it v<version> and push. */
const release = (version) => {
	writeFileSync(
		join(work, 'package.json'),
		`${JSON.stringify({ name: 'pkg', version }, null, 2)}\n`
	);
	git('add', '-A');
	git('commit', '-m', `chore(release): update version to ${version}`);
	git('tag', `v${version}`);
	git('push', 'origin', 'master', `v${version}`);
};

beforeEach(() => {
	tmp = mkdtempSync(join(tmpdir(), 'docs-latest-test-'));
	origin = join(tmp, 'salesforce', 'design-system-react.git');
	work = join(tmp, 'work');
	mkdirSync(origin, { recursive: true });
	mkdirSync(join(work, 'scripts'), { recursive: true });
	env = {
		...process.env,
		GIT_CONFIG_GLOBAL: '/dev/null',
		GIT_CONFIG_SYSTEM: '/dev/null',
		GIT_AUTHOR_NAME: 'Test',
		GIT_AUTHOR_EMAIL: 'test@example.com',
		GIT_COMMITTER_NAME: 'Test',
		GIT_COMMITTER_EMAIL: 'test@example.com',
	};
	sh(origin, 'git', ['init', '--bare', '-b', 'master']);
	git('init', '-b', 'master');
	git('config', 'commit.gpgsign', 'false');
	git('remote', 'add', 'origin', origin);
	copyFileSync(SCRIPT, join(work, 'scripts', 'docs-latest.ts'));
	release('11.0.0-rc.1');
});

afterEach(() => rmSync(tmp, { recursive: true, force: true }));

describe('docs-latest script', () => {
	it('creates docs-latest at the tag commit', () => {
		const r = docsLatest('v11.0.0-rc.1');
		expect(r.status, r.stderr).toBe(0);
		expect(remoteSha('docs-latest')).toBe(remoteSha('v11.0.0-rc.1^{commit}'));
	});

	it('moves docs-latest forward and lists the docs-only commits it replaces', () => {
		docsLatest('v11.0.0-rc.1');
		// A docs-only fix cherry-picked onto docs-latest
		git('fetch', 'origin', 'docs-latest');
		git('switch', '-c', 'docs-latest', 'origin/docs-latest');
		writeFileSync(join(work, 'fix.md'), 'fix\n');
		git('add', '-A');
		git('commit', '-m', 'docs: fix a typo');
		git('push', 'origin', 'docs-latest');
		git('switch', 'master');
		release('11.0.0');

		const r = docsLatest('v11.0.0');
		expect(r.status, r.stderr).toBe(0);
		expect(r.stdout).toContain('11.0.0-rc.1 -> 11.0.0');
		expect(r.stdout).toContain('docs: fix a typo');
		expect(remoteSha('docs-latest')).toBe(remoteSha('v11.0.0^{commit}'));
	});

	it('refuses an older release or a prerelease over a stable one, unless --force', () => {
		release('11.1.0');
		docsLatest('v11.1.0');
		git('switch', '-c', 'patch', 'v11.0.0-rc.1');
		release('11.0.5');
		release('11.2.0-rc.0');

		const older = docsLatest('v11.0.5');
		expect(older.status).toBe(1);
		expect(older.stderr).toContain('older than docs-latest (11.1.0)');
		const pre = docsLatest('v11.2.0-rc.0');
		expect(pre.status).toBe(1);
		expect(pre.stderr).toContain('is a prerelease');
		expect(remoteSha('docs-latest')).toBe(remoteSha('v11.1.0^{commit}'));

		const forced = docsLatest('v11.2.0-rc.0', '--force');
		expect(forced.status, forced.stderr).toBe(0);
		expect(remoteSha('docs-latest')).toBe(remoteSha('v11.2.0-rc.0^{commit}'));
	});

	it('orders prereleases: rc.1 to rc.2 moves, rc.2 to rc.1 does not', () => {
		release('11.0.0-rc.2');
		docsLatest('v11.0.0-rc.2');
		const r = docsLatest('v11.0.0-rc.1');
		expect(r.status).toBe(1);
		expect(r.stderr).toContain('older than');
	});

	it('fails for a tag that is not on origin, and changes nothing on --dry-run', () => {
		expect(docsLatest('v9.9.9').stderr).toContain('is not on origin');
		const r = docsLatest('v11.0.0-rc.1', '--dry-run');
		expect(r.status, r.stderr).toBe(0);
		expect(r.stdout).toContain('[dry-run] create docs-latest');
		expect(hasBranch()).toBe(false);
	});
});
