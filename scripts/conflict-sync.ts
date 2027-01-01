/*
 * Keep open PRs mergeable after pushes to master. A maintainer runs it locally
 * (the `milestone-sync` loop), as themselves: `gh` and `git push` use their
 * own credentials, so each push starts `verify`.
 *
 * Usage:
 *   tsx scripts/conflict-sync.ts [--dry-run]
 *
 * It checks the open, same-repo, non-Dependabot PRs that have a milestone,
 * the label or auto-merge, bases first, so a stack is checked in order. It skips PRs in the merge queue. For each PR
 * it tries the merge of the base into the branch:
 *
 * - No conflict: remove the `merge conflicts` label. A PR that is only behind
 *   is not updated; the merge queue tests the merged result.
 * - A conflict that comes only from a squash merge: GitHub retargeted the PR
 *   after its base PR merged, and the PR still has that PR's commits. Merge
 *   with the old base PR's last head as the merge base, so only the PR's own
 *   changes and the newer base commits are merged.
 * - A conflict only in generated files or Markdown: take the base side of
 *   `api/`, `package-lock.json` and the story snapshot, then regenerate them.
 *   In Markdown, keep both sides of a hunk where both sides only added lines.
 * - Any other conflict (code, or Markdown where a side changed a line): add
 *   the label, turn auto-merge off, and comment with the files. A maintainer
 *   resolves it.
 *
 * A fixed branch is typechecked and pushed (a merge commit, never a rebase)
 * only when CONFLICT_SYNC_PUSH=1. Without it, a fixable PR gets the label too.
 * It never turns auto-merge on; the maintainer does that.
 *
 * Environment:
 *   GH_TOKEN               for `gh` (labels, comments, auto-merge)
 *   CONFLICT_SYNC_PUSH     1 = push fixed branches
 *   CONFLICT_SYNC_AUTHORS  comma-separated logins; empty = every same-repo author
 *
 * It never resolves a code conflict and never rewrites a branch's history
 * (the lease only guards against a push that lands during the run).
 */
import { execFileSync, spawnSync } from 'child_process';
import { createHash } from 'crypto';
import { existsSync, readFileSync, writeFileSync } from 'fs';
import { join } from 'path';
import { isMain } from './is-main.ts';

export const LABEL = 'merge conflicts';
const REPO = 'salesforce/design-system-react';

export type PullRequest = {
	number: number;
	headRefName: string;
	baseRefName: string;
	isCrossRepository: boolean;
	isDraft: boolean;
	author: { login: string };
	labels: { name: string }[];
	autoMergeRequest: object | null;
	milestone: { title: string } | null;
};

export type SelectedPr = PullRequest & {
	labeled: boolean;
	autoMerge: boolean;
	depth: number;
};

/** The PRs to check, bases before heads. */
export function selectPrs(
	prs: PullRequest[],
	{ authors = [] as string[], label = LABEL } = {}
): SelectedPr[] {
	const baseOf = new Map(prs.map((p) => [p.headRefName, p.baseRefName]));
	// The number of open PRs below this one in its stack.
	const depth = (base: string): number => {
		let d = 0;
		for (
			let b: string | undefined = base;
			b && baseOf.has(b) && d < 50;
			b = baseOf.get(b)
		)
			d++;
		return d;
	};
	return prs
		.filter(
			(p) =>
				!p.isCrossRepository &&
				p.author.login !== 'app/dependabot' &&
				(authors.length === 0 || authors.includes(p.author.login)) &&
				// A PR opts in with a milestone, the label, or auto-merge.
				(p.milestone !== null ||
					p.autoMergeRequest !== null ||
					p.labels.some((l) => l.name === label))
		)
		.map((p) => ({
			...p,
			labeled: p.labels.some((l) => l.name === label),
			autoMerge: p.autoMergeRequest !== null,
			depth: depth(p.baseRefName),
		}))
		.sort((a, b) => a.depth - b.depth || a.number - b.number);
}

export type FileKind = 'api' | 'lock' | 'snapshot' | 'markdown' | 'code';

/** How a conflicted file is resolved. */
export function kindOf(file: string): FileKind {
	if (file.startsWith('api/')) return 'api';
	if (file === 'package-lock.json') return 'lock';
	if (
		file === 'components/__tests__/__snapshots__/story-snapshots.test.jsx.snap'
	)
		return 'snapshot';
	if (file.endsWith('.md')) return 'markdown';
	return 'code';
}

/**
 * Resolve diff3 conflict markers where both sides only added lines (the base
 * section is empty): keep the branch's lines, then the base branch's lines.
 * Returns null when a hunk has base lines, because then a side changed or
 * removed a line and a person must choose.
 */
export function resolveAddedLines(text: string): string | null {
	const lines = text.split('\n');
	const out: string[] = [];
	for (let i = 0; i < lines.length; i++) {
		if (!lines[i].startsWith('<<<<<<< ')) {
			out.push(lines[i]);
			continue;
		}
		const ours: string[] = [];
		const theirs: string[] = [];
		let j = i + 1;
		for (; j < lines.length && !lines[j].startsWith('||||||| '); j++) {
			if (lines[j].startsWith('=======') || lines[j].startsWith('<<<<<<< '))
				return null; // not diff3 style
			ours.push(lines[j]);
		}
		if (j + 1 >= lines.length || lines[j + 1] !== '=======') return null;
		for (j += 2; j < lines.length && !lines[j].startsWith('>>>>>>> '); j++)
			theirs.push(lines[j]);
		if (j >= lines.length) return null;
		out.push(...ours, ...theirs);
		i = j;
	}
	return out.join('\n');
}

export type MergeResult =
	| { status: 'clean' }
	| { status: 'merged'; files: string[]; regenerate: FileKind[] }
	| { status: 'conflict'; files: string[]; code: string[] };

const run = (cwd: string, cmd: string, args: string[]) =>
	spawnSync(cmd, args, { cwd, encoding: 'utf8', maxBuffer: 1 << 28 });

const gitIn =
	(cwd: string) =>
	(...args: string[]) => {
		const r = run(cwd, 'git', args);
		if (r.status !== 0)
			throw new Error(`git ${args.join(' ')}: ${r.stderr || r.stdout}`);
		return r.stdout.trim();
	};

/**
 * Merge `base` into the commit `head` in the worktree `cwd`, and leave HEAD
 * on the merge commit (detached). With `mergeBase`, merge with that commit as
 * the merge base, and only when the result is clean.
 */
export function mergeBranch(
	cwd: string,
	head: string,
	base: string,
	message: string,
	mergeBase?: string
): MergeResult {
	const git = gitIn(cwd);
	if (run(cwd, 'git', ['merge-base', '--is-ancestor', base, head]).status === 0)
		return { status: 'clean' };
	const tree = run(cwd, 'git', [
		'merge-tree',
		'--write-tree',
		'--name-only',
		'--no-messages',
		...(mergeBase ? [`--merge-base=${mergeBase}`] : []),
		head,
		base,
	]);
	if (tree.status !== 0 && tree.status !== 1)
		throw new Error(`git merge-tree: ${tree.stderr}`);
	const [treeId, ...files] = tree.stdout.trim().split('\n').filter(Boolean);
	if (tree.status === 0) {
		if (!mergeBase) return { status: 'clean' };
		const commit = git(
			'commit-tree',
			treeId,
			'-p',
			head,
			'-p',
			base,
			'-m',
			message
		);
		git('checkout', '-q', '--detach', commit);
		return { status: 'merged', files: [], regenerate: [] };
	}
	if (mergeBase) return { status: 'conflict', files, code: files };

	const code = files.filter((f) => kindOf(f) === 'code');
	if (code.length) return { status: 'conflict', files, code };

	git('checkout', '-q', '--detach', head);
	run(cwd, 'git', [
		'-c',
		'merge.conflictStyle=diff3',
		'-c',
		'rerere.enabled=false',
		'merge',
		'--no-ff',
		'--no-commit',
		base,
	]);
	const unmerged = git('diff', '--name-only', '--diff-filter=U')
		.split('\n')
		.filter(Boolean);
	const failed: string[] = [];
	const regenerate = new Set<FileKind>();
	for (const file of unmerged) {
		const kind = kindOf(file);
		if (kind === 'markdown') {
			const path = join(cwd, file);
			const fixed = existsSync(path)
				? resolveAddedLines(readFileSync(path, 'utf8'))
				: null;
			if (fixed === null) failed.push(file);
			else {
				writeFileSync(path, fixed);
				git('add', '--', file);
			}
		} else if (
			run(cwd, 'git', ['checkout', '--theirs', '--', file]).status === 0
		) {
			git('add', '--', file);
			regenerate.add(kind);
		} else failed.push(file); // modify/delete: a person decides
	}
	if (failed.length) {
		run(cwd, 'git', ['merge', '--abort']);
		return { status: 'conflict', files, code: failed };
	}
	git('commit', '-q', '--no-verify', '-m', message);
	return { status: 'merged', files, regenerate: [...regenerate] };
}

const gh = (...args: string[]): string =>
	execFileSync('gh', args, { encoding: 'utf8', maxBuffer: 1 << 28 }).trim();
const tryGh = (...args: string[]): boolean => {
	try {
		gh(...args);
		return true;
	} catch {
		return false;
	}
};

/** The last head of the merged PR that GitHub retargeted `n` away from. */
function squashBase(
	n: number,
	base: string,
	head: string,
	cwd: string
): string | null {
	const [owner, name] = REPO.split('/');
	let event: { oldBase: string; newBase: string } | undefined;
	try {
		const data = JSON.parse(
			gh(
				'api',
				'graphql',
				'-F',
				`n=${n}`,
				'-f',
				`o=${owner}`,
				'-f',
				`r=${name}`,
				'-f',
				'query=query($o:String!,$r:String!,$n:Int!){repository(owner:$o,name:$r){pullRequest(number:$n){timelineItems(itemTypes:[AUTOMATIC_BASE_CHANGE_SUCCEEDED_EVENT],last:1){nodes{... on AutomaticBaseChangeSucceededEvent{oldBase newBase}}}}}}'
			)
		);
		event = data.data.repository.pullRequest.timelineItems.nodes[0];
	} catch {
		return null;
	}
	if (!event || event.newBase !== base) return null;
	const merged = JSON.parse(
		gh(
			'pr',
			'list',
			'-R',
			REPO,
			'--state',
			'merged',
			'--head',
			event.oldBase,
			'--limit',
			'1',
			'--json',
			'headRefOid,baseRefName'
		)
	)[0];
	if (!merged || merged.baseRefName !== base) return null;
	const sha: string = merged.headRefOid;
	if (run(cwd, 'git', ['cat-file', '-e', `${sha}^{commit}`]).status !== 0)
		return null;
	return run(cwd, 'git', ['merge-base', '--is-ancestor', sha, head]).status ===
		0
		? sha
		: null;
}

const lockHash = (cwd: string) =>
	createHash('sha1')
		.update(readFileSync(join(cwd, 'package-lock.json')))
		.digest('hex');

/** Regenerate, commit and typecheck the merge at HEAD. Returns an error or null. */
function finish(cwd: string, regenerate: FileKind[]): string | null {
	const git = gitIn(cwd);
	const step = (what: string, cmd: string, args: string[]): string | null => {
		const r = run(cwd, cmd, args);
		return r.status === 0
			? null
			: `${what} failed:\n${(r.stdout + r.stderr)
					.split('\n')
					.filter((l) => /error|ERR!/i.test(l))
					.slice(0, 8)
					.join('\n')}`;
	};
	const commitIf = (paths: string[], message: string) => {
		if (git('status', '--porcelain', '--', ...paths)) {
			git('add', '--', ...paths);
			git('commit', '-q', '--no-verify', '-m', message);
		}
	};
	if (regenerate.includes('lock')) {
		const e = step('npm install --package-lock-only', 'npm', [
			'install',
			'--package-lock-only',
			'--ignore-scripts',
			'--no-audit',
			'--no-fund',
		]);
		if (e) return e;
		commitIf(['package-lock.json'], 'chore: regenerate package-lock.json');
	}
	const stamp = join(cwd, 'node_modules', '.conflict-sync-lock');
	if (!existsSync(stamp) || readFileSync(stamp, 'utf8') !== lockHash(cwd)) {
		const e = step('npm ci', 'npm', ['ci', '--no-audit', '--no-fund']);
		if (e) return e;
		writeFileSync(stamp, lockHash(cwd));
	}
	const api = step('api:update', 'npm', ['run', '-s', 'api:update']);
	if (api) return api;
	commitIf(['api'], 'chore: update the api/ snapshot');
	if (regenerate.includes('snapshot')) {
		const e = step('story snapshot update', 'npx', [
			'vitest',
			'run',
			'--project',
			'unit',
			'components/__tests__/story-snapshots.test.jsx',
			'-u',
		]);
		if (e) return e;
		commitIf(
			['components/__tests__/__snapshots__'],
			'test: update the story snapshots'
		);
	}
	return step('typecheck', 'npm', ['run', '-s', 'typecheck']);
}

function main() {
	const dryRun = process.argv.includes('--dry-run');
	const push = process.env.CONFLICT_SYNC_PUSH === '1' && !dryRun;
	const authors = (process.env.CONFLICT_SYNC_AUTHORS ?? '')
		.split(',')
		.map((s) => s.trim())
		.filter(Boolean);
	const cwd = process.cwd();
	const git = gitIn(cwd);
	const log = (line: string) => {
		console.log(line);
	};
	const act = (what: string, ...args: string[]) => {
		if (dryRun) return log(`would ${what}`);
		if (!tryGh(...args)) log(`could not ${what}`);
	};

	for (const { number, state } of JSON.parse(
		gh(
			'pr',
			'list',
			'-R',
			REPO,
			'--state',
			'all',
			'--label',
			LABEL,
			'--limit',
			'200',
			'--json',
			'number,state'
		)
	) as { number: number; state: string }[])
		if (state !== 'OPEN')
			act(
				`remove the label from #${number} (${state})`,
				'pr',
				'edit',
				'-R',
				REPO,
				String(number),
				'--remove-label',
				LABEL
			);

	const [owner, name] = REPO.split('/');
	const queued = new Set<number>(
		JSON.parse(
			gh(
				'api',
				'graphql',
				'-f',
				`o=${owner}`,
				'-f',
				`r=${name}`,
				'-f',
				'query=query($o:String!,$r:String!){repository(owner:$o,name:$r){pullRequests(states:OPEN,first:100){nodes{number isInMergeQueue}}}}'
			)
		)
			.data.repository.pullRequests.nodes.filter(
				(p: { isInMergeQueue: boolean }) => p.isInMergeQueue
			)
			.map((p: { number: number }) => p.number)
	);
	const prs = selectPrs(
		JSON.parse(
			gh(
				'pr',
				'list',
				'-R',
				REPO,
				'--state',
				'open',
				'--limit',
				'200',
				'--json',
				'number,headRefName,baseRefName,isCrossRepository,isDraft,author,labels,autoMergeRequest,milestone'
			)
		),
		{ authors }
	);

	git('fetch', '-q', 'origin', '--prune');
	for (const pr of prs) {
		const n = String(pr.number);
		const head = pr.headRefName;
		const base = `origin/${pr.baseRefName}`;
		if (queued.has(pr.number)) {
			log(`skip #${n} ${head} (in the merge queue)`);
			continue;
		}
		const old = git('rev-parse', `origin/${head}`);
		const message = `Merge branch '${pr.baseRefName}' into ${head}`;
		const flag = (why: string, files: string[]) => {
			if (!pr.labeled)
				act(
					`add the label to #${n} (${why})`,
					'pr',
					'edit',
					'-R',
					REPO,
					n,
					'--add-label',
					LABEL
				);
			if (pr.autoMerge)
				act(
					`turn auto-merge off on #${n}`,
					'pr',
					'merge',
					'-R',
					REPO,
					n,
					'--disable-auto'
				);
			if (!pr.labeled)
				act(
					`comment on #${n}`,
					'pr',
					'comment',
					'-R',
					REPO,
					n,
					'--body',
					`conflict-sync: merging \`${pr.baseRefName}\` into this branch needs a person (${why}). Files: ${files.map((f) => `\`${f}\``).join(', ')}.${pr.autoMerge ? ' I turned auto-merge off; turn it on again after the fix.' : ''}`
				);
			log(`NEEDS_PERSON #${n} ${head}: ${why}: ${files.join(' ')}`);
		};

		let result = mergeBranch(cwd, old, base, message);
		let how =
			'merged the base; regenerated the generated files and kept both added Markdown lines';
		if (result.status === 'conflict') {
			const t = squashBase(pr.number, pr.baseRefName, old, cwd);
			const squash = t ? mergeBranch(cwd, old, base, message, t) : null;
			if (squash?.status === 'merged') {
				result = squash;
				how = `the conflict came only from the squash merge of the old base, so I merged with its last head (\`${t!.slice(0, 9)}\`) as the merge base`;
			}
		}
		if (result.status === 'clean') {
			if (pr.labeled)
				act(
					`remove the label from #${n} (no conflict)`,
					'pr',
					'edit',
					'-R',
					REPO,
					n,
					'--remove-label',
					LABEL
				);
			log(`ok #${n} ${head}`);
			continue;
		}
		if (result.status === 'conflict') {
			flag(
				'conflicts outside generated files and added Markdown lines',
				result.code
			);
			continue;
		}
		if (!push) {
			git('checkout', '-q', '--detach', old);
			flag(
				dryRun ? 'dry run; fixable' : 'fixable, but this run has no push token',
				result.files
			);
			continue;
		}
		const error = finish(cwd, result.regenerate);
		if (error) {
			git('checkout', '-q', '--detach', old);
			flag(`the merge is not pushed: ${error.split('\n')[0]}`, result.files);
			continue;
		}
		const r = run(cwd, 'git', [
			'push',
			'-q',
			`--force-with-lease=${head}:${old}`,
			'origin',
			`HEAD:${head}`,
		]);
		if (r.status !== 0) {
			log(
				`could not push #${n} ${head} (lease or hook): ${r.stderr.trim().split('\n').pop()}`
			);
			continue;
		}
		const sha = git('rev-parse', '--short', 'HEAD');
		act(
			`comment on #${n}`,
			'pr',
			'comment',
			'-R',
			REPO,
			n,
			'--body',
			`conflict-sync: ${how}, in \`${sha}\`.${result.files.length ? ` Files: ${result.files.map((f) => `\`${f}\``).join(', ')}.` : ''}`
		);
		if (pr.labeled)
			act(
				`remove the label from #${n} (fixed)`,
				'pr',
				'edit',
				'-R',
				REPO,
				n,
				'--remove-label',
				LABEL
			);
		log(`fixed #${n} ${head} -> ${sha}`);
	}
}

if (isMain(import.meta.url)) main();
