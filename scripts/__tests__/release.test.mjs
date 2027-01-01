/*
 * End-to-end test for scripts/release.ts (`npm run release-pr`).
 *
 * Runs the real script against throwaway git repos: a local bare repo named
 * `salesforce/design-system-react.git` stands in for `origin`, and a stub `gh`
 * on PATH records the `pr create` call instead of hitting GitHub. Nothing real
 * is pushed or opened.
 */
import { spawnSync } from 'child_process';
import {
	chmodSync,
	copyFileSync,
	existsSync,
	mkdirSync,
	mkdtempSync,
	readFileSync,
	rmSync,
	writeFileSync,
} from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';
import { fileURLToPath } from 'url';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

const SCRIPT = fileURLToPath(new URL('../release.ts', import.meta.url));
const CHANGELOG_SCRIPT = fileURLToPath(
	new URL('../changelog.ts', import.meta.url)
);
const SECTIONS_SCRIPT = fileURLToPath(
	new URL('../pr-sections.ts', import.meta.url)
);
const MIGRATION_SCRIPT = fileURLToPath(
	new URL('../migration-guide.ts', import.meta.url)
);
const ROADMAP_SCRIPT = fileURLToPath(
	new URL('../roadmap-snapshot.ts', import.meta.url)
);
// The throwaway repos have no node_modules, so run the script with this repo's tsx.
const TSX = fileURLToPath(
	new URL('../../node_modules/.bin/tsx', import.meta.url)
);

const GH_STUB = `#!/bin/sh
case "$1 $2" in
  "auth status") exit 0 ;;
  "pr create")
    printf '%s\\n' "$@" > "$GH_ARGS_FILE"
    cat > "$GH_BODY_FILE"
    echo "https://github.com/salesforce/design-system-react/pull/1"
    exit 0 ;;
  "pr view")
    cat "$GH_PR_DIR/$3.json"
    exit 0 ;;
esac
echo "unexpected gh call: $*" >&2
exit 1
`;

const BASE_PACKAGE = {
	name: '@salesforce/design-system-react',
	version: '11.0.0-alpha.3',
	publishConfig: { tag: 'alpha' },
	description: 'Salesforce Lightning Design System for React',
	scripts: { 'release-pr': 'tsx scripts/release.ts' },
};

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

const writePackage = (pkg) =>
	writeFileSync(
		join(work, 'package.json'),
		`${JSON.stringify(pkg, null, 2)}\n`
	);
const releasedPackage = (branch) =>
	JSON.parse(git('show', `origin/${branch}:package.json`));

/** Run the release script inside the work repo. */
const release = (...args) => {
	const r = spawnSync(TSX, ['scripts/release.ts', ...args], {
		cwd: work,
		encoding: 'utf8',
		env,
	});
	return { status: r.status, stdout: r.stdout, stderr: r.stderr };
};

/** Set up master at `version`, tagged and pushed, plus one commit after the tag. */
const seedMaster = (pkg) => {
	writePackage(pkg);
	git('add', '-A');
	git('commit', '-m', 'chore: release baseline');
	git('tag', `v${pkg.version}`);
	writeFileSync(join(work, 'feature.txt'), 'x\n');
	git('add', '-A');
	git('commit', '-m', 'feat: a change shipped since the last tag');
	git('push', '-u', 'origin', 'master', '--tags');
};

beforeEach(() => {
	tmp = mkdtempSync(join(tmpdir(), 'release-test-'));
	origin = join(tmp, 'salesforce', 'design-system-react.git');
	work = join(tmp, 'work');
	mkdirSync(origin, { recursive: true });
	mkdirSync(join(work, 'scripts'), { recursive: true });
	mkdirSync(join(tmp, 'bin'));
	mkdirSync(join(tmp, 'prs'));

	writeFileSync(join(tmp, 'bin', 'gh'), GH_STUB);
	chmodSync(join(tmp, 'bin', 'gh'), 0o755);

	env = {
		...process.env,
		PATH: `${join(tmp, 'bin')}:${process.env.PATH}`,
		GH_ARGS_FILE: join(tmp, 'gh-args.txt'),
		GH_BODY_FILE: join(tmp, 'gh-body.txt'),
		GH_PR_DIR: join(tmp, 'prs'),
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
	copyFileSync(SCRIPT, join(work, 'scripts', 'release.ts'));
	copyFileSync(CHANGELOG_SCRIPT, join(work, 'scripts', 'changelog.ts'));
	copyFileSync(SECTIONS_SCRIPT, join(work, 'scripts', 'pr-sections.ts'));
	copyFileSync(MIGRATION_SCRIPT, join(work, 'scripts', 'migration-guide.ts'));
	copyFileSync(ROADMAP_SCRIPT, join(work, 'scripts', 'roadmap-snapshot.ts'));
	git('add', '-A');
	seedMaster(BASE_PACKAGE);
});

afterEach(() => rmSync(tmp, { recursive: true, force: true }));

describe('release script', () => {
	describe('--eval', () => {
		const BRANCH = 'chore/release-11.0.0-alpha.4';
		/** Put an `eval:llm-docs` stub on master that writes `summary` to --json. */
		const seedEval = (exitCode = 0) => {
			writeFileSync(
				join(work, 'scripts', 'fake-eval.mjs'),
				[
					"import { execFileSync } from 'child_process';",
					"import { writeFileSync } from 'fs';",
					'const args = process.argv.slice(2);',
					`const pushed = execFileSync('git', ['ls-remote', 'origin', '${BRANCH}'], { encoding: 'utf8' }).trim();`,
					"writeFileSync('eval-args.json', JSON.stringify({ args, pushed: Boolean(pushed) }));",
					`if (${exitCode}) process.exit(${exitCode});`,
					"writeFileSync(args[args.indexOf('--json') + 1], JSON.stringify({ model: 'claude-sonnet-5-5', summaries: [",
					"  { context: 'llms', runs: 15, passed: 12, costUsd: 2.5 },",
					"  { context: 'none', runs: 15, passed: 4, costUsd: 1.25 },",
					']}));',
				].join('\n')
			);
			writeFileSync(join(work, '.gitignore'), 'eval-args.json\n');
			writePackage({
				...BASE_PACKAGE,
				scripts: {
					...BASE_PACKAGE.scripts,
					'eval:llm-docs': 'node scripts/fake-eval.mjs',
				},
			});
			git('add', '-A');
			git('commit', '-m', 'test: add the eval stub');
			git('push', 'origin', 'master');
		};
		const evalCall = () =>
			JSON.parse(readFileSync(join(work, 'eval-args.json'), 'utf8'));

		it('runs the eval before the push and puts the score in the PR body', () => {
			seedEval();
			const r = release('next', '--eval');
			expect(r.status, r.stderr).toBe(0);
			expect(evalCall()).toMatchObject({ pushed: false });
			expect(evalCall().args.slice(0, 2)).toEqual(['--build', '--json']);
			expect(readFileSync(env.GH_BODY_FILE, 'utf8')).toContain(
				'LLM-docs eval (`npm run eval:llm-docs`, claude-sonnet-5-5): 12/15 with the docs, 4/15 with no docs ($3.75).'
			);
		});

		it('stops before the push when the eval fails', () => {
			seedEval(1);
			const r = release('next', '--eval');
			expect(r.status).not.toBe(0);
			expect(git('ls-remote', 'origin', BRANCH)).toBe('');
			expect(git('branch', '--show-current')).toBe('master');
		});

		it('refuses a base branch with no eval script', () => {
			const r = release('next', '--eval');
			expect(r.status).not.toBe(0);
			expect(r.stderr).toContain('--eval needs the eval:llm-docs script');
		});

		it('runs no eval without the flag', () => {
			seedEval();
			expect(release('next').status).toBe(0);
			expect(() => evalCall()).toThrow();
			expect(readFileSync(env.GH_BODY_FILE, 'utf8')).not.toContain(
				'LLM-docs eval'
			);
		});
	});

	it('bumps a prerelease on a branch from origin/master, pushes it, and opens the PR', () => {
		// Start on an unrelated branch with unpushed work to prove the release
		// is cut from origin/master and the original branch is restored.
		git('switch', '-c', 'feat/unrelated');
		writeFileSync(join(work, 'unrelated.txt'), 'wip\n');
		git('add', '-A');
		git('commit', '-m', 'wip: should not ship');

		const r = release('next');
		expect(r.status, r.stderr).toBe(0);

		const branch = 'chore/release-11.0.0-alpha.4';
		git('fetch', 'origin', branch);

		// package.json: version bumped, dist-tag kept, key order preserved
		const pkg = releasedPackage(branch);
		expect(pkg.version).toBe('11.0.0-alpha.4');
		expect(pkg.publishConfig).toEqual({ tag: 'alpha' });
		expect(Object.keys(pkg)).toEqual(Object.keys(BASE_PACKAGE));

		// Only package.json differs from master; the unrelated work didn't leak in
		expect(
			git('diff', '--name-only', 'origin/master', `origin/${branch}`)
		).toBe('package.json');
		expect(git('log', '-1', '--format=%s', `origin/${branch}`)).toBe(
			'chore(release): update version to 11.0.0-alpha.4'
		);

		// Original branch restored, working tree clean
		expect(git('branch', '--show-current')).toBe('feat/unrelated');
		expect(git('status', '--porcelain', '--untracked-files=no')).toBe('');

		// gh pr create got the right args and a body listing changes since the tag
		const args = readFileSync(env.GH_ARGS_FILE, 'utf8').split('\n');
		const arg = (flag) => args[args.indexOf(flag) + 1];
		expect(arg('--repo')).toBe('salesforce/design-system-react');
		expect(arg('--base')).toBe('master');
		expect(arg('--head')).toBe(branch);
		expect(arg('--title')).toBe(
			'chore(release): update version to 11.0.0-alpha.4'
		);
		const body = readFileSync(env.GH_BODY_FILE, 'utf8');
		expect(body).toContain('`11.0.0-alpha.3` to `11.0.0-alpha.4`');
		expect(body).toContain('feat: a change shipped since the last tag');
		expect(body).not.toContain('wip: should not ship');

		// Tells the maintainer the follow-up step
		expect(r.stdout).toContain('pull/1');
		expect(r.stdout).toContain(
			'gh release create v11.0.0-alpha.4 --target master --generate-notes --prerelease'
		);
	});

	it('writes the CHANGELOG.md section from the merged PR bodies', () => {
		writeFileSync(
			join(work, 'CHANGELOG.md'),
			[
				'# Changelog',
				'',
				'## [Unreleased]',
				'',
				'### Fixed',
				'',
				'- A fix already on master',
				'',
				'[Unreleased]: https://github.com/salesforce/design-system-react/compare/v11.0.0-alpha.3...HEAD',
				'',
			].join('\n')
		);
		git('add', '-A');
		git('commit', '-m', 'docs: changelog baseline');
		// A merged PR with a Changelog section, and one without.
		for (const [n, branch] of [
			[41, 'fix/a'],
			[42, 'feat/b'],
		]) {
			git('switch', '-c', branch);
			writeFileSync(join(work, `${branch.replace('/', '-')}.txt`), 'x\n');
			git('add', '-A');
			git('commit', '-m', `change ${n}`);
			git('switch', 'master');
			git(
				'merge',
				'--no-ff',
				branch,
				'-m',
				`Merge pull request #${n} from salesforce/${branch}`
			);
		}
		git('push', 'origin', 'master');
		const prJson = (number, title, body) =>
			writeFileSync(
				join(env.GH_PR_DIR, `${number}.json`),
				JSON.stringify({
					number,
					title,
					body,
					url: `https://github.com/salesforce/design-system-react/pull/${number}`,
				})
			);
		prJson(
			41,
			'fix: a',
			'### Changelog\n\n#### Fixed\n\n- `Combobox`: closes on a click outside\n\n#### Release notes\n\n- Amend the Search entry\n'
		);
		prJson(42, 'feat: add a widget', 'No section.');
		// A PR that edited CHANGELOG.md itself adds nothing.
		git('switch', '-c', 'docs/c');
		writeFileSync(
			join(work, 'CHANGELOG.md'),
			readFileSync(join(work, 'CHANGELOG.md'), 'utf8').replace(
				'- A fix already on master',
				'- A fix already on master\n- Written in the file by #43'
			)
		);
		git('commit', '-am', 'docs: edit the changelog');
		git('switch', 'master');
		git(
			'merge',
			'--no-ff',
			'docs/c',
			'-m',
			'Merge pull request #43 from salesforce/docs/c'
		);
		git('push', 'origin', 'master');
		prJson(
			43,
			'fix: c',
			'### Changelog\n\n#### Fixed\n\n- Duplicate of the file entry\n'
		);

		const dry = release('next', '--dry-run');
		expect(dry.status, dry.stderr).toBe(0);
		expect(dry.stdout).toContain('## [11.0.0-alpha.4] - ');
		expect(git('ls-remote', '--heads', 'origin', 'chore/release-*')).toBe('');

		const r = release('next');
		expect(r.status, r.stderr).toBe(0);
		const branch = 'chore/release-11.0.0-alpha.4';
		git('fetch', 'origin', branch);
		expect(
			git('diff', '--name-only', 'origin/master', `origin/${branch}`)
				.split('\n')
				.sort()
		).toEqual(['CHANGELOG.md', 'package.json']);

		const changelog = git('show', `origin/${branch}:CHANGELOG.md`);
		expect(changelog).toMatch(
			/## \[Unreleased\]\n\n## \[11\.0\.0-alpha\.4\] - \d{4}-\d{2}-\d{2}\n\n### Added\n\n- Add a widget \(\[#42\]\)\n\n### Fixed\n\n- A fix already on master\n- Written in the file by #43\n- `Combobox`: closes on a click outside \(\[#41\]\)/
		);
		expect(changelog).toContain(
			'[Unreleased]: https://github.com/salesforce/design-system-react/compare/v11.0.0-alpha.4...HEAD\n[11.0.0-alpha.4]: https://github.com/salesforce/design-system-react/compare/v11.0.0-alpha.3...v11.0.0-alpha.4\n[#41]: https://github.com/salesforce/design-system-react/pull/41'
		);

		const body = readFileSync(env.GH_BODY_FILE, 'utf8');
		expect(body).toContain('- [ ] #41: Amend the Search entry');
		expect(body).toContain('no `### Changelog` section): #42.');
		expect(body).toContain('already in [Unreleased]: #43.');
		expect(changelog).toContain('- Written in the file by #43');
		expect(changelog).not.toContain('Duplicate of the file entry');
		expect(r.stdout).toContain(
			'gh release create v11.0.0-alpha.4 --target master --notes-file <(npx tsx scripts/changelog.ts --section 11.0.0-alpha.4) --prerelease'
		);
	});

	describe('docs/migration-v11.md', () => {
		const GUIDE = [
			'# Migrating',
			'',
			'## Per-component changes',
			'',
			'### `Alert`',
			'',
			'- **Non-breaking**: `variant` required → optional',
			'',
		].join('\n');
		/** Merge PR #n with `body` into master, with a file of its own. */
		const mergePr = (n, body) => {
			const branch = `feat/pr-${n}`;
			git('switch', '-c', branch);
			writeFileSync(join(work, `pr-${n}.txt`), 'x\n');
			git('add', '-A');
			git('commit', '-m', `change ${n}`);
			git('switch', 'master');
			git(
				'merge',
				'--no-ff',
				branch,
				'-m',
				`Merge pull request #${n} from salesforce/${branch}`
			);
			writeFileSync(
				join(env.GH_PR_DIR, `${n}.json`),
				JSON.stringify({
					number: n,
					title: `docs: change ${n}`,
					body,
					url: `https://github.com/salesforce/design-system-react/pull/${n}`,
				})
			);
		};
		beforeEach(() => {
			mkdirSync(join(work, 'docs'));
			mkdirSync(join(work, 'components'));
			writeFileSync(join(work, 'docs', 'migration-v11.md'), GUIDE);
			writeFileSync(
				join(work, 'components', 'index.ts'),
				"export { default as Alert } from './alert';\nexport { default as Button } from './button';\n"
			);
			git('add', '-A');
			git('commit', '-m', 'docs: migration baseline');
			mergePr(
				51,
				'### Migration\n\n#### `Button`\n\n- **Breaking**: `a` → `b`\n\n#### `Buton`\n\n- **Breaking**: typo\n'
			);
			mergePr(52, '### Migration\n\nNone\n');
			git('push', 'origin', 'master');
		});

		it('adds the PR-body entries and lists the ones it cannot place', () => {
			const dry = release('next', '--dry-run');
			expect(dry.status, dry.stderr).toBe(0);
			expect(dry.stdout).toContain('- #51 `Button`: **Breaking**: `a` → `b`');
			expect(git('ls-remote', '--heads', 'origin', 'chore/release-*')).toBe('');

			const r = release('next');
			expect(r.status, r.stderr).toBe(0);
			const branch = 'chore/release-11.0.0-alpha.4';
			git('fetch', 'origin', branch);
			expect(
				git('diff', '--name-only', 'origin/master', `origin/${branch}`)
					.split('\n')
					.sort()
			).toEqual(['docs/migration-v11.md', 'package.json']);
			expect(git('show', `origin/${branch}:docs/migration-v11.md`)).toBe(
				`${GUIDE}\n### \`Button\`\n\n- **Breaking**: \`a\` → \`b\``
			);
			const body = readFileSync(env.GH_BODY_FILE, 'utf8');
			expect(body).toContain('- #51 `Button`: **Breaking**: `a` → `b`');
			expect(body).toContain(
				'- [ ] #51 `Buton`: **Breaking**: typo (the heading is not a component export or a heading in the guide)'
			);
		});

		it('changes nothing when no PR has an entry', () => {
			writeFileSync(
				join(env.GH_PR_DIR, '51.json'),
				JSON.stringify({
					number: 51,
					title: 'docs: x',
					body: 'None.',
					url: 'u',
				})
			);
			const r = release('next');
			expect(r.status, r.stderr).toBe(0);
			const branch = 'chore/release-11.0.0-alpha.4';
			git('fetch', 'origin', branch);
			expect(
				git('diff', '--name-only', 'origin/master', `origin/${branch}`)
			).toBe('package.json');
		});
	});

	describe('ROADMAP.md banner and snapshot', () => {
		const today = new Date().toISOString().slice(0, 10);
		const banner = (version) =>
			[
				'# v11 Roadmap',
				'',
				'> **Status: release candidate.** v11 is published under the',
				`> \`rc\` npm tag; the latest release is \`${version}\`. The stable 0.10.x line`,
				'> stays on the `latest` tag.',
				'',
			].join('\n');
		const snapshot = (date, counts) =>
			[
				`## Status Snapshot (${date})`,
				'',
				'| Area | State |',
				'| ---- | ----- |',
				'| Lint | 0 errors |',
				'',
				'<!-- release-pr:counts -->',
				'',
				counts,
				'',
				'<!-- /release-pr:counts -->',
				'',
			].join('\n');
		const seedRoadmap = (text) => {
			writeFileSync(join(work, 'ROADMAP.md'), text);
			git('add', '-A');
			git('commit', '-m', 'docs: roadmap baseline');
			git('push', 'origin', 'master');
		};

		it('updates the version in the banner and nothing else', () => {
			seedRoadmap(banner('11.0.0-alpha.3'));

			const r = release('next');
			expect(r.status, r.stderr).toBe(0);
			const branch = 'chore/release-11.0.0-alpha.4';
			git('fetch', 'origin', branch);
			expect(
				git('diff', '--name-only', 'origin/master', `origin/${branch}`)
					.split('\n')
					.sort()
			).toEqual(['ROADMAP.md', 'package.json']);
			expect(git('show', `origin/${branch}:ROADMAP.md`)).toBe(
				banner('11.0.0-alpha.4').trim()
			);
			expect(readFileSync(env.GH_BODY_FILE, 'utf8')).not.toContain(
				'banner by hand'
			);
		});

		it('updates the snapshot date and counts from the files on the branch', () => {
			for (const file of [
				'components/button/__docs__/button.stories.tsx',
				'components/button/__tests__/button.test.jsx',
				'components/button/__tests__/button.browser.test.jsx',
				'utilities/__tests__/tabbable.test.ts',
				'components/button/button.type-test.tsx',
			]) {
				mkdirSync(join(work, file, '..'), { recursive: true });
				writeFileSync(join(work, file), '\n');
			}
			seedRoadmap(
				`${banner('11.0.0-alpha.3')}\n${snapshot('2026-01-01', 'old counts')}`
			);

			const r = release('next');
			expect(r.status, r.stderr).toBe(0);
			const branch = 'chore/release-11.0.0-alpha.4';
			git('fetch', 'origin', branch);
			// scripts/__tests__ has no tests in the throwaway repo.
			expect(git('show', `origin/${branch}:ROADMAP.md`)).toBe(
				`${banner('11.0.0-alpha.4')}\n${snapshot(
					today,
					'**Counts at `11.0.0-alpha.4`:** 1 component story files; 3 Vitest files (2 jsdom `unit`, 1 Playwright `browser`, 0 Node `scripts`); 1 type-test files.'
				)}`.trim()
			);
		});

		it('asks for the status and tag to be edited by hand for a stable release', () => {
			seedRoadmap(banner('11.0.0-alpha.3'));

			const r = release('11.0.0');
			expect(r.status, r.stderr).toBe(0);
			git('fetch', 'origin', 'chore/release-11.0.0');
			expect(git('show', 'origin/chore/release-11.0.0:ROADMAP.md')).toContain(
				'the latest release is `11.0.0`'
			);
			expect(readFileSync(env.GH_BODY_FILE, 'utf8')).toContain(
				'update the status and the npm tag in the `ROADMAP.md` banner and the Publishing row by hand'
			);
		});

		it('skips a ROADMAP.md without the banner', () => {
			seedRoadmap('# Roadmap\n\nNo banner here.\n');

			const r = release('next');
			expect(r.status, r.stderr).toBe(0);
			expect(r.stdout).toContain('ROADMAP.md has no "the latest release is"');
			const branch = 'chore/release-11.0.0-alpha.4';
			git('fetch', 'origin', branch);
			expect(
				git('diff', '--name-only', 'origin/master', `origin/${branch}`)
			).toBe('package.json');
		});

		it('skips a branch with no ROADMAP.md', () => {
			const r = release('next');
			expect(r.status, r.stderr).toBe(0);
			expect(r.stdout).toContain('ROADMAP.md has no "the latest release is"');
		});

		it('--dry-run prints the banner change and the counts', () => {
			seedRoadmap(
				`${banner('11.0.0-alpha.3')}\n${snapshot('2026-01-01', 'old counts')}`
			);

			const r = release('next', '--dry-run');
			expect(r.status, r.stderr).toBe(0);
			expect(r.stdout).toContain(
				'[dry-run] ROADMAP.md banner: latest release `11.0.0-alpha.3` -> `11.0.0-alpha.4`'
			);
			expect(r.stdout).toContain(
				'[dry-run] ROADMAP.md counts: **Counts at `11.0.0-alpha.4`:** 0 component story files;'
			);
		});
	});

	it('accepts an explicit version and sets the matching dist-tag', () => {
		const r = release('11.0.0-beta.1');
		expect(r.status, r.stderr).toBe(0);
		git('fetch', 'origin', 'chore/release-11.0.0-beta.1');
		const pkg = releasedPackage('chore/release-11.0.0-beta.1');
		expect(pkg.version).toBe('11.0.0-beta.1');
		expect(pkg.publishConfig.tag).toBe('beta');
	});

	it('drops publishConfig.tag for a stable release so it publishes as latest', () => {
		const r = release('11.0.0');
		expect(r.status, r.stderr).toBe(0);
		git('fetch', 'origin', 'chore/release-11.0.0');
		const pkg = releasedPackage('chore/release-11.0.0');
		expect(pkg.version).toBe('11.0.0');
		expect(pkg).not.toHaveProperty('publishConfig');
		expect(r.stdout).toContain(
			'gh release create v11.0.0 --target master --generate-notes'
		);
		expect(r.stdout).not.toContain('--prerelease');
	});

	it('drops a non-prerelease publishConfig.tag on master too, so a stable release publishes as latest', () => {
		writePackage({
			...BASE_PACKAGE,
			version: '11.0.0-rc.3',
			publishConfig: { tag: 'legacy' },
		});
		git('commit', '-am', 'chore: rc with a stray tag');
		git('tag', 'v11.0.0-rc.3');
		git('push', 'origin', 'master', '--tags');

		const r = release('11.0.0');
		expect(r.status, r.stderr).toBe(0);
		expect(r.stdout).toContain('11.0.0-rc.3 -> 11.0.0 (dist-tag: latest)');
		git('fetch', 'origin', 'chore/release-11.0.0');
		expect(releasedPackage('chore/release-11.0.0')).not.toHaveProperty(
			'publishConfig'
		);
		expect(r.stdout).not.toContain('--latest=false');
	});

	it('keeps other publishConfig keys when removing the tag', () => {
		writePackage({
			...BASE_PACKAGE,
			publishConfig: { tag: 'alpha', access: 'public' },
		});
		git('commit', '-am', 'chore: extra publishConfig');
		git('push', 'origin', 'master');

		expect(release('11.0.0').status).toBe(0);
		git('fetch', 'origin', 'chore/release-11.0.0');
		expect(releasedPackage('chore/release-11.0.0').publishConfig).toEqual({
			access: 'public',
		});
	});

	it('--dry-run reports the plan and changes nothing', () => {
		const r = release('next', '--dry-run');
		expect(r.status, r.stderr).toBe(0);
		expect(r.stdout).toContain(
			'[dry-run] 11.0.0-alpha.3 -> 11.0.0-alpha.4 (dist-tag: alpha)'
		);

		expect(git('ls-remote', '--heads', 'origin', 'chore/release-*')).toBe('');
		expect(git('branch', '--list', 'chore/release-*')).toBe('');
		expect(existsSync(env.GH_ARGS_FILE)).toBe(false);
		expect(
			JSON.parse(readFileSync(join(work, 'package.json'), 'utf8')).version
		).toBe('11.0.0-alpha.3');
	});

	describe('next --rc', () => {
		const setVersion = (version) => {
			writePackage({ ...BASE_PACKAGE, version });
			git('commit', '-am', `chore: ${version}`);
			git('push', 'origin', 'master');
		};

		it('starts the release candidate from an alpha', () => {
			const r = release('next', '--rc');
			expect(r.status, r.stderr).toBe(0);
			git('fetch', 'origin', 'chore/release-11.0.0-rc.0');
			const pkg = releasedPackage('chore/release-11.0.0-rc.0');
			expect(pkg.version).toBe('11.0.0-rc.0');
			expect(pkg.publishConfig.tag).toBe('rc');
		});

		it('starts the release candidate from a beta', () => {
			setVersion('11.0.0-beta.2');
			const r = release('next', '--rc', '--dry-run');
			expect(r.status, r.stderr).toBe(0);
			expect(r.stdout).toContain(
				'[dry-run] 11.0.0-beta.2 -> 11.0.0-rc.0 (dist-tag: rc)'
			);
		});

		it('increments an existing release candidate', () => {
			setVersion('11.0.0-rc.0');
			const r = release('--rc', 'next', '--dry-run');
			expect(r.status, r.stderr).toBe(0);
			expect(r.stdout).toContain(
				'[dry-run] 11.0.0-rc.0 -> 11.0.0-rc.1 (dist-tag: rc)'
			);
		});
	});

	describe('--base (maintenance branch)', () => {
		/**
		 * Push a 0.10.x-style branch: stable version, tab-indented package.json,
		 * and `publishConfig` only if one is given.
		 */
		const seedMaintenance = (version, publishConfig) => {
			git('switch', '-c', '0.10.x', 'master');
			const { publishConfig: _publishConfig, ...rest } = BASE_PACKAGE;
			const pkg = { ...rest, version };
			if (publishConfig) {
				// Same position as on 0.10.x: right after `version`.
				delete pkg.description;
				delete pkg.scripts;
				Object.assign(pkg, {
					publishConfig,
					description: rest.description,
					scripts: rest.scripts,
				});
			}
			writeFileSync(
				join(work, 'package.json'),
				`${JSON.stringify(pkg, null, '\t')}\n`
			);
			git('commit', '-am', 'chore: maintenance baseline');
			git('tag', `v${version}`);
			writeFileSync(join(work, 'fix.txt'), 'x\n');
			git('add', '-A');
			git('commit', '-m', 'fix: a maintenance fix');
			git('push', '-u', 'origin', '0.10.x', '--tags');
			git('switch', 'master');
		};

		it('"next" patch-bumps a stable version from origin/<base> and targets it', () => {
			seedMaintenance('0.10.65');

			const r = release('next', '--base', '0.10.x');
			expect(r.status, r.stderr).toBe(0);

			const branch = 'chore/release-0.10.66';
			git('fetch', 'origin', branch);
			const pkg = releasedPackage(branch);
			expect(pkg.version).toBe('0.10.66');
			expect(pkg).not.toHaveProperty('publishConfig');

			// Cut from the maintenance branch, only package.json changed, tabs kept
			expect(
				git('diff', '--name-only', 'origin/0.10.x', `origin/${branch}`)
			).toBe('package.json');
			expect(git('show', `origin/${branch}:package.json`)).toContain(
				'\n\t"version": "0.10.66"'
			);
			expect(git('branch', '--show-current')).toBe('master');

			const args = readFileSync(env.GH_ARGS_FILE, 'utf8').split('\n');
			expect(args[args.indexOf('--base') + 1]).toBe('0.10.x');
			const body = readFileSync(env.GH_BODY_FILE, 'utf8');
			expect(body).toContain('`0.10.65` to `0.10.66`');
			expect(body).toContain('fix: a maintenance fix');
			expect(body).not.toContain('feat: a change shipped since the last tag');

			expect(r.stdout).toContain(
				'gh release create v0.10.66 --target 0.10.x --generate-notes'
			);
			expect(r.stdout).not.toContain('--prerelease');
			expect(r.stdout).not.toContain('--latest=false');
		});

		it("keeps the branch's own publishConfig.tag (legacy) for a stable release", () => {
			seedMaintenance('0.10.66', { tag: 'legacy' });

			const r = release('next', '--base', '0.10.x');
			expect(r.status, r.stderr).toBe(0);
			expect(r.stdout).toContain('0.10.66 -> 0.10.67 (dist-tag: legacy)');

			const branch = 'chore/release-0.10.67';
			git('fetch', 'origin', branch);
			const pkg = releasedPackage(branch);
			expect(pkg.version).toBe('0.10.67');
			expect(pkg.publishConfig).toEqual({ tag: 'legacy' });
			// Only the version line changed: tag, key order and tabs are kept
			expect(
				git('diff', '--unified=0', 'origin/0.10.x', `origin/${branch}`)
					.split('\n')
					.filter((l) => /^[-+]\s/.test(l))
			).toEqual(['-\t"version": "0.10.66",', '+\t"version": "0.10.67",']);

			const body = readFileSync(env.GH_BODY_FILE, 'utf8');
			expect(body).toContain('(npm dist-tag: `legacy`)');
			// GitHub's "Latest" release stays on the current major
			expect(r.stdout).toContain(
				'gh release create v0.10.67 --target 0.10.x --generate-notes --latest=false'
			);
			expect(r.stdout).not.toContain('--prerelease');
		});

		it('--dry-run shows the kept tag', () => {
			seedMaintenance('0.10.66', { tag: 'legacy' });
			const r = release('next', '--base', '0.10.x', '--dry-run');
			expect(r.status, r.stderr).toBe(0);
			expect(r.stdout).toContain(
				'[dry-run] 0.10.66 -> 0.10.67 (dist-tag: legacy)'
			);
		});

		it('drops a leftover prerelease tag for a stable release', () => {
			seedMaintenance('0.10.66', { tag: 'rc', access: 'public' });
			const r = release('next', '--base', '0.10.x');
			expect(r.status, r.stderr).toBe(0);
			expect(r.stdout).toContain('(dist-tag: latest)');
			git('fetch', 'origin', 'chore/release-0.10.67');
			expect(releasedPackage('chore/release-0.10.67').publishConfig).toEqual({
				access: 'public',
			});
		});

		it('uses the prerelease tag for a prerelease version', () => {
			seedMaintenance('0.10.66', { tag: 'legacy' });
			const r = release('0.10.67-beta.0', '--base', '0.10.x', '--dry-run');
			expect(r.status, r.stderr).toBe(0);
			expect(r.stdout).toContain('0.10.66 -> 0.10.67-beta.0 (dist-tag: beta)');
		});

		it('accepts an explicit version with the flag before it', () => {
			seedMaintenance('0.10.65');
			const r = release('--base', '0.10.x', '0.10.70', '--dry-run');
			expect(r.status, r.stderr).toBe(0);
			expect(r.stdout).toContain(
				'[dry-run] 0.10.65 -> 0.10.70 (dist-tag: latest)'
			);
			expect(r.stdout).toContain('from origin/0.10.x');
		});
	});

	describe('refuses to run', () => {
		const expectFailure = (r, message) => {
			expect(r.status).toBe(1);
			expect(r.stderr).toContain(message);
			// Nothing was pushed or opened
			expect(git('ls-remote', '--heads', 'origin', 'chore/release-*')).toBe('');
			expect(existsSync(env.GH_ARGS_FILE)).toBe(false);
		};

		it('with no version', () => {
			expectFailure(release(), 'usage:');
		});

		it.each(['bogus', '11.0', 'v11.0.0', '11.0.0-alpha'])(
			'for unsupported version %s',
			(v) => {
				expectFailure(release(v), 'is not a supported version');
			}
		);

		it('when the version is already on master', () => {
			expectFailure(
				release('11.0.0-alpha.3'),
				'master is already at 11.0.0-alpha.3'
			);
		});

		it('when the tag already exists on origin', () => {
			git('tag', 'v11.0.0-alpha.4');
			git('push', 'origin', 'v11.0.0-alpha.4');
			expectFailure(release('next'), 'tag v11.0.0-alpha.4 already exists');
		});

		it('when "next" is used on a stable version', () => {
			writePackage({ ...BASE_PACKAGE, version: '11.0.0' });
			git('commit', '-am', 'chore: stable');
			git('push', 'origin', 'master');
			expectFailure(release('next'), '"next" needs a prerelease version');
		});

		it('when "next --rc" is used on a stable version', () => {
			writePackage({ ...BASE_PACKAGE, version: '11.0.0' });
			git('commit', '-am', 'chore: stable');
			git('push', 'origin', 'master');
			expectFailure(
				release('next', '--rc'),
				'"next --rc" needs a prerelease version, but master is at 11.0.0'
			);
		});

		it('when --rc is passed with an explicit version', () => {
			expectFailure(release('11.0.0-rc.0', '--rc'), 'usage:');
		});

		it('when --base has no branch', () => {
			expectFailure(release('next', '--base'), 'usage:');
		});

		it('when tracked files are modified', () => {
			writeFileSync(join(work, 'feature.txt'), 'dirty\n');
			expectFailure(release('next'), 'working tree is not clean');
		});

		it('when origin is not the upstream repo', () => {
			const fork = join(tmp, 'someone', 'fork.git');
			mkdirSync(fork, { recursive: true });
			sh(fork, 'git', ['init', '--bare', '-b', 'master']);
			git('remote', 'set-url', 'origin', fork);
			expectFailure(
				release('next'),
				'origin must be salesforce/design-system-react'
			);
		});
	});
});
