/*
 * Prepare a release PR: bump the package version on a fresh branch cut from
 * origin/<base> (default master), commit, push, and open the PR.
 *
 * Usage:
 *   tsx scripts/release.ts <version | next [--rc]> [--base <branch>] [--eval] [--dry-run]
 *
 *   <version>        Explicit version, e.g. 11.0.0-alpha.4 or 11.0.0
 *   next             Increment the trailing number of the current prerelease
 *                    (11.0.0-alpha.3 -> 11.0.0-alpha.4). On a maintenance
 *                    branch (`--base` other than master), a stable version gets
 *                    a patch bump (0.10.65 -> 0.10.66). Not valid for a stable
 *                    version on master.
 *   next --rc        Start or continue the release candidate:
 *                    11.0.0-alpha.N or -beta.N -> 11.0.0-rc.0, and
 *                    11.0.0-rc.N -> 11.0.0-rc.N+1. Promote an rc to stable with
 *                    an explicit version (11.0.0).
 *   --base <branch>  Release from this branch instead of master, e.g. 0.10.x.
 *   --eval           Before the push, run the LLM-docs eval on the release
 *                    branch (`npm run eval:llm-docs -- --build`: Sonnet, paid,
 *                    about $5 and 10-20 minutes) and put its score in the PR
 *                    body. If the eval cannot run, the release stops before
 *                    the push. Without the flag, no model is called.
 *   --dry-run        Print what would happen; change nothing.
 *
 * This stops at the PR. After it merges, create the GitHub Release
 * (`gh release create v<version> --target <base> [--prerelease]`), which
 * triggers the base branch's .github/workflows/npm-publish.yml.
 *
 * `publishConfig.tag` is kept in step with the version: `alpha` / `beta` / `rc`
 * for prereleases. A stable release on master removes it, so it publishes as
 * `latest`. A stable release on a maintenance branch keeps the branch's own
 * non-prerelease tag (0.10.x publishes as `legacy`), and the follow-up
 * `gh release create` gets `--latest=false` so GitHub's "Latest" release stays
 * on the current major.
 *
 * ROADMAP.md is updated too: the banner version ("the latest release is
 * `<version>`"), the Status Snapshot date and its counts line (see
 * scripts/roadmap-snapshot.ts). A branch without the banner (such as 0.10.x)
 * is skipped.
 *
 * docs/migration-v11.md gets the entries from the `### Migration` sections of
 * the merged PR bodies (see scripts/migration-guide.ts). Entries that cannot
 * be placed are listed as to-dos in the PR body. A branch without the guide is
 * skipped.
 */
import { execFileSync } from 'child_process';
import {
	existsSync,
	mkdtempSync,
	readFileSync,
	rmSync,
	writeFileSync,
} from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';
import { fileURLToPath } from 'url';
import {
	fetchMergedPrs,
	generateReleaseSection,
	type MergedPullRequest,
	releasePrSummary,
} from './changelog.ts';
import {
	addMigrationEntries,
	knownHeadings,
	migrationSummary,
} from './migration-guide.ts';
import { updateRoadmap } from './roadmap-snapshot.ts';

const root = fileURLToPath(new URL('..', import.meta.url));
const pkgPath = `${root}package.json`;
const changelogPath = `${root}CHANGELOG.md`;
const roadmapPath = `${root}ROADMAP.md`;
const MIGRATION = 'docs/migration-v11.md';
const migrationPath = `${root}${MIGRATION}`;
const REPO = 'salesforce/design-system-react';
const SEMVER = /^\d+\.\d+\.\d+(-([a-z]+)\.\d+)?$/;
const PRERELEASE_TAGS = ['alpha', 'beta', 'rc'];

interface PackageJson {
	publishConfig?: Record<string, unknown>;
	[key: string]: unknown;
}

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const rc = args.includes('--rc');
const runEval = args.includes('--eval');
const baseIndex = args.indexOf('--base');
const base = baseIndex === -1 ? 'master' : args[baseIndex + 1];
const [input] = args.filter(
	(a, i) => !a.startsWith('--') && (baseIndex === -1 || i !== baseIndex + 1)
);
const USAGE =
	'usage: tsx scripts/release.ts <version | next [--rc]> [--base <branch>] [--eval] [--dry-run]';

const run = (
	cmd: string,
	cmdArgs: string[],
	opts: { input?: string } = {}
): string =>
	execFileSync(cmd, cmdArgs, {
		cwd: root,
		encoding: 'utf8',
		stdio: ['pipe', 'pipe', 'inherit'],
		...opts,
	}).trim();
const git = (...a: string[]): string => run('git', a);
const fail = (msg: string): never => {
	console.error(`release: ${msg}`);
	process.exit(1);
};
const step = (msg: string) =>
	console.log(`${dryRun ? '[dry-run] ' : ''}${msg}`);

if (!input) fail(USAGE);
if (!base || base.startsWith('--')) fail(USAGE);
if (rc && input !== 'next') fail(USAGE);

// Preflight
if (git('status', '--porcelain', '--untracked-files=no'))
	fail('working tree is not clean');
if (!git('remote', 'get-url', 'origin').includes(REPO)) {
	fail(`origin must be ${REPO}, not a fork`);
}
run('gh', ['auth', 'status']);
git('fetch', 'origin', base);

// Read the current version from origin/<base>, not the working branch.
const basePkg = JSON.parse(git('show', `origin/${base}:package.json`));
const current = basePkg.version;
if (runEval && !basePkg.scripts?.['eval:llm-docs'])
	fail(`--eval needs the eval:llm-docs script, which ${base} does not have`);

let version = input;
if (input === 'next') {
	const prerelease = current.match(/^(.*-[a-z]+\.)(\d+)$/);
	const stable = current.match(/^(\d+\.\d+\.)(\d+)$/);
	if (rc) {
		const candidate = current.match(/^(\d+\.\d+\.\d+)-(alpha|beta|rc)\.(\d+)$/);
		if (!candidate)
			fail(
				`"next --rc" needs a prerelease version, but ${base} is at ${current}`
			);
		version =
			candidate[2] === 'rc'
				? `${candidate[1]}-rc.${Number(candidate[3]) + 1}`
				: `${candidate[1]}-rc.0`;
	} else if (prerelease) {
		version = `${prerelease[1]}${Number(prerelease[2]) + 1}`;
	} else if (stable && base !== 'master') {
		version = `${stable[1]}${Number(stable[2]) + 1}`;
	} else {
		fail(`"next" needs a prerelease version, but ${base} is at ${current}`);
	}
}
if (!SEMVER.test(version))
	fail(`"${version}" is not a supported version (x.y.z or x.y.z-alpha.N)`);
if (version === current) fail(`${base} is already at ${version}`);
if (git('ls-remote', '--tags', 'origin', `v${version}`))
	fail(`tag v${version} already exists`);

const prereleaseTag = version.match(SEMVER)?.[2]; // undefined for stable
// A maintenance branch publishes its stable releases under its own tag
// (`legacy` for 0.10.x), so they don't take `latest` from the current major.
const baseTag: unknown = basePkg.publishConfig?.tag;
const maintenanceTag =
	!prereleaseTag &&
	base !== 'master' &&
	typeof baseTag === 'string' &&
	!PRERELEASE_TAGS.includes(baseTag)
		? baseTag
		: undefined;
const distTag = prereleaseTag ?? maintenanceTag; // undefined: `latest`
const branch = `chore/release-${version}`;
const title = `chore(release): update version to ${version}`;
const originalBranch = git('rev-parse', '--abbrev-ref', 'HEAD');

step(`${current} -> ${version} (dist-tag: ${distTag ?? 'latest'})`);
step(
	`branch ${branch} from origin/${base}, commit "${title}", ${runEval ? 'run the LLM-docs eval, ' : ''}push, open PR`
);

interface EvalSummary {
	model: string;
	summaries: {
		context: string;
		runs: number;
		passed: number;
		costUsd: number;
	}[];
}

/** Run the LLM-docs eval on the release branch; its score for the PR body. */
const llmDocsEval = (): string[] => {
	const dir = mkdtempSync(join(tmpdir(), 'release-eval-'));
	const file = join(dir, 'summary.json');
	try {
		execFileSync(
			'npm',
			['run', '--silent', 'eval:llm-docs', '--', '--build', '--json', file],
			{ cwd: root, stdio: 'inherit' }
		);
		const summary: EvalSummary = JSON.parse(readFileSync(file, 'utf8'));
		const score = (context: string, label: string) => {
			const found = summary.summaries.find((s) => s.context === context);
			return found ? [`${found.passed}/${found.runs} ${label}`] : [];
		};
		const cost = summary.summaries.reduce((total, s) => total + s.costUsd, 0);
		return [
			'',
			`LLM-docs eval (\`npm run eval:llm-docs\`, ${summary.model}): ${[...score('llms', 'with the docs'), ...score('none', 'with no docs')].join(', ')} ($${cost.toFixed(2)}).`,
		];
	} finally {
		rmSync(dir, { recursive: true, force: true });
	}
};

// CHANGELOG.md: turn [Unreleased] into this version's section, with the
// entries from the PRs merged since the last tag (see scripts/changelog.ts).
const lastTag = `v${current}`;
const today = new Date().toISOString().slice(0, 10);
const range = `${lastTag}..origin/${base}`;
// The changelog and migration steps share one read of the merged PRs.
let mergedCache: MergedPullRequest[] | undefined;
const loadPrs = () => (mergedCache ??= fetchMergedPrs({ range, cwd: root }));
const generateChangelog = (changelog: string) =>
	generateReleaseSection({
		changelog,
		range,
		version,
		previousVersion: current,
		date: today,
		cwd: root,
		loadPrs,
	});
const readBaseChangelog = () => {
	try {
		return git('show', `origin/${base}:CHANGELOG.md`);
	} catch {
		return '';
	}
};

// docs/migration-v11.md: add the `### Migration` entries of the merged PRs.
const noMigration = `${MIGRATION} not found; not adding migration entries`;
const migrationUpdate = (guide: string, componentsIndex: string) =>
	addMigrationEntries(guide, loadPrs(), knownHeadings(componentsIndex, guide));
const showOnBase = (path: string) =>
	git('ls-tree', '--name-only', `origin/${base}`, path)
		? git('show', `origin/${base}:${path}`)
		: undefined;

// ROADMAP.md: the script updates the banner version, the snapshot date and
// the counts. Edit the status and the npm tag by hand (for example at GA).
const lines = (out: string) => out.split('\n').filter(Boolean);
const roadmapUpdate = (roadmap: string, files: string[]) =>
	updateRoadmap(roadmap, { version, date: today, files });
const noBanner =
	'ROADMAP.md has no "the latest release is" banner; not updating it';

if (dryRun) {
	const baseRoadmap = git(
		'ls-tree',
		'--name-only',
		`origin/${base}`,
		'ROADMAP.md'
	)
		? roadmapUpdate(
				git('show', `origin/${base}:ROADMAP.md`),
				lines(git('ls-tree', '-r', '--name-only', `origin/${base}`))
			)
		: undefined;
	step(
		baseRoadmap
			? `ROADMAP.md banner: latest release \`${baseRoadmap.from}\` -> \`${version}\``
			: noBanner
	);
	if (baseRoadmap?.counts) step(`ROADMAP.md counts: ${baseRoadmap.counts}`);
	const generated = generateChangelog(readBaseChangelog());
	if (generated) {
		const start = generated.changelog.indexOf(`## [${version}]`);
		const end = generated.changelog.indexOf('\n## ', start + 1);
		step(
			`CHANGELOG.md section:\n\n${generated.changelog.slice(start, end === -1 ? undefined : end).trim()}\n`
		);
		const summary = releasePrSummary(generated.collected);
		if (summary) step(summary);
	} else {
		step(
			'CHANGELOG.md has no ## [Unreleased] heading; not generating a section'
		);
	}
	const baseGuide = showOnBase(MIGRATION);
	if (baseGuide !== undefined) {
		const summary = migrationSummary(
			migrationUpdate(baseGuide, showOnBase('components/index.ts') ?? '')
		);
		step(summary || `${MIGRATION}: no new entries`);
	} else {
		step(noMigration);
	}
	process.exit(0);
}

git('switch', '-c', branch, '--no-track', `origin/${base}`);
try {
	// Rewrite package.json, preserving key order and the branch's indentation
	// (0.10.x uses tabs).
	const raw = readFileSync(pkgPath, 'utf8');
	const indent = raw.match(/^\{\r?\n([ \t]+)"/)?.[1] ?? 2;
	const pkg: PackageJson = JSON.parse(raw);
	const next: Record<string, unknown> = {};
	for (const [key, value] of Object.entries(pkg)) {
		if (key === 'publishConfig') continue;
		next[key] = key === 'version' ? version : value;
		if (key === 'version' && distTag) {
			next.publishConfig = { ...pkg.publishConfig, tag: distTag };
		}
	}
	if (!distTag && pkg.publishConfig) {
		const { tag: _tag, ...rest } = pkg.publishConfig;
		if (Object.keys(rest).length) next.publishConfig = rest;
	}
	writeFileSync(pkgPath, `${JSON.stringify(next, null, indent)}\n`);

	const generated = generateChangelog(readBaseChangelog());
	if (generated) writeFileSync(changelogPath, generated.changelog);
	else
		console.log(
			'CHANGELOG.md has no ## [Unreleased] heading; not generating a section'
		);

	const roadmap = existsSync(roadmapPath)
		? roadmapUpdate(readFileSync(roadmapPath, 'utf8'), lines(git('ls-files')))
		: undefined;
	if (roadmap) writeFileSync(roadmapPath, roadmap.roadmap);
	else console.log(noBanner);

	const migration = existsSync(migrationPath)
		? migrationUpdate(
				readFileSync(migrationPath, 'utf8'),
				existsSync(`${root}components/index.ts`)
					? readFileSync(`${root}components/index.ts`, 'utf8')
					: ''
			)
		: undefined;
	if (migration?.added.length) writeFileSync(migrationPath, migration.guide);
	else if (!migration) console.log(noMigration);

	const changed = git('diff', '--name-only').split('\n');
	const allowed = ['package.json', 'CHANGELOG.md', 'ROADMAP.md', MIGRATION];
	if (
		!changed.includes('package.json') ||
		changed.some((f) => !allowed.includes(f))
	)
		throw new Error(
			`expected package.json (and CHANGELOG.md, ROADMAP.md, ${MIGRATION}) to change, got: ${changed.join(', ')}`
		);

	const log = git('log', '--oneline', `${lastTag}..origin/${base}`);
	git('commit', '-am', title);
	const evalLines = runEval ? llmDocsEval() : [];
	git('push', '-u', 'origin', branch);

	const body = [
		'Fixes #',
		'',
		'### Additional description',
		'',
		`Bumps the package version from \`${current}\` to \`${version}\` (npm dist-tag: \`${distTag ?? 'latest'}\`).`,
		'After this merges, create the GitHub Release `v' +
			version +
			'` to publish.',
		...evalLines,
		'',
		...(generated
			? [
					'',
					'Review the generated `CHANGELOG.md` section in this PR before merging. Edit the text here, not in the source PRs.',
					'',
					releasePrSummary(generated.collected),
				]
			: []),
		...(migration && migrationSummary(migration)
			? ['', migrationSummary(migration)]
			: []),
		...(roadmap && !prereleaseTag
			? [
					'',
					'This is a stable release: update the status and the npm tag in the `ROADMAP.md` banner and the Publishing row by hand. The release script changed only the version, the snapshot date and the counts.',
					'',
				]
			: []),
		`Changes since \`${lastTag}\`:`,
		'',
		'```',
		log || '(none found; check that the previous tag exists)',
		'```',
	].join('\n');
	const url = run(
		'gh',
		[
			'pr',
			'create',
			'--repo',
			REPO,
			'--base',
			base,
			'--head',
			branch,
			'--title',
			title,
			'--body-file',
			'-',
		],
		{ input: body }
	);
	console.log(`\nOpened ${url}`);
	const notes = generated
		? `--notes-file <(npx tsx scripts/changelog.ts --section ${version})`
		: '--generate-notes';
	console.log(
		`After it merges: gh release create v${version} --target ${base} ${notes}${prereleaseTag ? ' --prerelease' : ''}${maintenanceTag ? ' --latest=false' : ''}`
	);
} finally {
	git('switch', originalBranch);
}
