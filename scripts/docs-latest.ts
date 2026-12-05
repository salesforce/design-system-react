/*
 * Point the docs site at a release: force-push the release tag's commit to the
 * `docs-latest` branch. A push to `docs-latest` runs
 * .github/workflows/docs-site.yml, which publishes the site.
 *
 * Usage:
 *   tsx scripts/docs-latest.ts v<version> [--force] [--dry-run]
 *
 *   v<version>  A release tag on origin, e.g. v11.0.0 or v11.0.0-rc.2.
 *   --force     Move the branch even if the tag is older than the version on
 *               `docs-latest`, or is a prerelease while the site shows a
 *               stable version.
 *   --dry-run   Print what would happen; change nothing.
 *
 * Run it after `gh release create`. For a docs-only fix between releases,
 * cherry-pick the fix onto `docs-latest` and push; the next run of this script
 * replaces those commits, which are on master too.
 */
import { execFileSync } from 'child_process';
import { fileURLToPath } from 'url';

const root = fileURLToPath(new URL('..', import.meta.url));
const REPO = 'salesforce/design-system-react';
const BRANCH = 'docs-latest';
const SEMVER = /^(\d+)\.(\d+)\.(\d+)(?:-([a-z]+)\.(\d+))?$/;
const USAGE =
	'usage: tsx scripts/docs-latest.ts v<version> [--force] [--dry-run]';

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const force = args.includes('--force');
const [tag] = args.filter((a) => !a.startsWith('--'));

const git = (...a: string[]): string =>
	execFileSync('git', a, {
		cwd: root,
		encoding: 'utf8',
		stdio: ['pipe', 'pipe', 'inherit'],
	}).trim();
const fail = (msg: string): never => {
	console.error(`docs-latest: ${msg}`);
	process.exit(1);
};
const step = (msg: string) =>
	console.log(`${dryRun ? '[dry-run] ' : ''}${msg}`);

/** Negative, zero or positive, like a sort comparator. Stable sorts after its prereleases. */
const compareVersions = (a: string, b: string): number => {
	const pa = a.match(SEMVER);
	const pb = b.match(SEMVER);
	if (!pa || !pb) throw new Error(`cannot compare "${a}" and "${b}"`);
	for (let i = 1; i <= 3; i += 1) {
		const d = Number(pa[i]) - Number(pb[i]);
		if (d) return d;
	}
	if (!pa[4] || !pb[4]) return (pa[4] ? -1 : 0) - (pb[4] ? -1 : 0);
	if (pa[4] !== pb[4]) return pa[4] < pb[4] ? -1 : 1; // alpha < beta < rc
	return Number(pa[5]) - Number(pb[5]);
};

if (!tag || !tag.startsWith('v')) fail(USAGE);
const version = tag.slice(1);
if (!SEMVER.test(version)) fail(`"${tag}" is not a release tag (v<x.y.z>)`);
if (!git('remote', 'get-url', 'origin').includes(REPO)) {
	fail(`origin must be ${REPO}, not a fork`);
}

if (!git('ls-remote', '--tags', 'origin', `refs/tags/${tag}`)) {
	fail(`tag ${tag} is not on origin; create the GitHub Release first`);
}
git('fetch', '--quiet', 'origin', 'tag', tag, '--no-tags');
const target = git('rev-parse', `${tag}^{commit}`);

const current = git('ls-remote', '--heads', 'origin', BRANCH).split(/\s/)[0];
if (current) {
	git('fetch', '--quiet', 'origin', BRANCH);
	const shown: string = JSON.parse(
		git('show', `origin/${BRANCH}:package.json`)
	).version;
	if (current === target) fail(`${BRANCH} is already at ${tag}`);
	if (!force) {
		if (SEMVER.test(shown) && compareVersions(version, shown) < 0) {
			fail(
				`${tag} is older than ${BRANCH} (${shown}); pass --force to move it back`
			);
		}
		if (SEMVER.test(shown) && !shown.includes('-') && version.includes('-')) {
			fail(
				`${tag} is a prerelease and ${BRANCH} shows ${shown}; pass --force to publish it`
			);
		}
	}
	const dropped = git('log', '--oneline', `${target}..${current}`);
	step(`${BRANCH}: ${shown} -> ${version}`);
	if (dropped) {
		step(
			`These ${BRANCH} commits are not in ${tag}; check that master has them:`
		);
		console.log(dropped);
	}
} else {
	step(`create ${BRANCH} at ${tag}`);
}

if (dryRun) process.exit(0);
git(
	'push',
	`--force-with-lease=refs/heads/${BRANCH}:${current}`,
	'origin',
	`${target}:refs/heads/${BRANCH}`
);
console.log(
	`Pushed ${tag} to ${BRANCH}. The "Docs site" workflow publishes it: https://github.com/${REPO}/actions/workflows/docs-site.yml`
);
