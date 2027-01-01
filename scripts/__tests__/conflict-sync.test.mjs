/*
 * Tests for scripts/conflict-sync.ts. The merge tests run real git in
 * throwaway repos; nothing calls GitHub.
 */
import { execFileSync } from 'child_process';
import {
	mkdirSync,
	mkdtempSync,
	readFileSync,
	rmSync,
	writeFileSync,
} from 'fs';
import { tmpdir } from 'os';
import { dirname, join } from 'path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import {
	kindOf,
	mergeBranch,
	resolveAddedLines,
	selectPrs,
} from '../conflict-sync.ts';

const pr = (number, head, base, extra = {}) => ({
	number,
	headRefName: head,
	baseRefName: base,
	isCrossRepository: false,
	isDraft: false,
	author: { login: 'maintainer' },
	labels: [],
	autoMergeRequest: null,
	milestone: { title: '11.0.0' },
	...extra,
});

describe('selectPrs', () => {
	it('orders bases before heads and drops fork and Dependabot PRs', () => {
		const out = selectPrs([
			pr(3, 'c', 'b'),
			pr(1, 'a', 'master'),
			pr(2, 'b', 'a', { isDraft: true }),
			pr(4, 'fork', 'master', { isCrossRepository: true }),
			pr(5, 'deps', 'master', { author: { login: 'app/dependabot' } }),
		]);
		expect(out.map((p) => p.number)).toEqual([1, 2, 3]);
		expect(out.map((p) => p.depth)).toEqual([0, 1, 2]);
	});

	it('keeps only the listed authors, and reads the label and auto-merge', () => {
		const out = selectPrs(
			[
				pr(1, 'a', 'master', {
					labels: [{ name: 'merge conflicts' }],
					autoMergeRequest: { mergeMethod: 'SQUASH' },
				}),
				pr(2, 'b', 'master', { author: { login: 'someone' } }),
			],
			{ authors: ['maintainer'] }
		);
		expect(out).toHaveLength(1);
		expect(out[0]).toMatchObject({ labeled: true, autoMerge: true });
	});

	it('skips a PR with no milestone, label or auto-merge', () => {
		const out = selectPrs([
			pr(1, 'a', 'master', { milestone: null }),
			pr(2, 'b', 'master', {
				milestone: null,
				labels: [{ name: 'merge conflicts' }],
			}),
			pr(3, 'c', 'master', {
				milestone: null,
				autoMergeRequest: { mergeMethod: 'SQUASH' },
			}),
			pr(4, 'd', 'a'),
		]);
		expect(out.map((p) => p.number)).toEqual([2, 3, 4]);
		// #4 is still below #1 in the stack.
		expect(out.find((p) => p.number === 4).depth).toBe(1);
	});
});

describe('kindOf', () => {
	it.each([
		['api/components/alert.api.d.ts', 'api'],
		['package-lock.json', 'lock'],
		[
			'components/__tests__/__snapshots__/story-snapshots.test.jsx.snap',
			'snapshot',
		],
		['ROADMAP.md', 'markdown'],
		['docs/migration-v11.md', 'markdown'],
		['package.json', 'code'],
		['components/alert/index.tsx', 'code'],
	])('%s is %s', (file, kind) => expect(kindOf(file)).toBe(kind));
});

describe('resolveAddedLines', () => {
	it('keeps both sides when both only added lines', () => {
		const text = [
			'- one',
			'<<<<<<< HEAD',
			'- from the branch',
			'||||||| base',
			'=======',
			'- from master',
			'>>>>>>> origin/master',
			'- two',
		].join('\n');
		expect(resolveAddedLines(text)).toBe(
			['- one', '- from the branch', '- from master', '- two'].join('\n')
		);
	});

	it('returns null when a side changed a line', () => {
		const text = [
			'<<<<<<< HEAD',
			'- [x] item',
			'||||||| base',
			'- [ ] item',
			'=======',
			'- [ ] item, reworded',
			'>>>>>>> origin/master',
		].join('\n');
		expect(resolveAddedLines(text)).toBeNull();
	});

	it('returns null for markers without a base section', () => {
		expect(
			resolveAddedLines(
				['<<<<<<< HEAD', 'a', '=======', 'b', '>>>>>>> x'].join('\n')
			)
		).toBeNull();
	});
});

describe('mergeBranch', () => {
	let repo;
	const git = (...args) =>
		execFileSync('git', args, { cwd: repo, encoding: 'utf8' }).trim();
	const write = (files) => {
		for (const [file, text] of Object.entries(files)) {
			mkdirSync(dirname(join(repo, file)), { recursive: true });
			writeFileSync(join(repo, file), text);
		}
		git('add', '-A');
	};
	const commit = (files, message) => {
		write(files);
		git('commit', '-q', '-m', message);
		return git('rev-parse', 'HEAD');
	};
	// A base commit, then a branch commit and a master commit from it.
	const fork = (start, branch, main) => {
		const root = commit(start, 'start');
		git('checkout', '-q', '-b', 'feature');
		const head = commit(branch, 'branch');
		git('checkout', '-q', 'main');
		const base = commit(main, 'main');
		return { root, head, base };
	};

	beforeEach(() => {
		repo = mkdtempSync(join(tmpdir(), 'conflict-sync-'));
		git('init', '-q', '-b', 'main');
		git('config', 'user.email', 'test@example.com');
		git('config', 'user.name', 'test');
		git('config', 'commit.gpgsign', 'false');
	});
	afterEach(() => rmSync(repo, { recursive: true, force: true }));

	it('reports clean when the base merges with no conflict', () => {
		const { head, base } = fork(
			{ 'a.ts': 'a\n', 'b.ts': 'b\n' },
			{ 'a.ts': 'A\n' },
			{ 'b.ts': 'B\n' }
		);
		expect(mergeBranch(repo, head, base, 'merge')).toEqual({ status: 'clean' });
	});

	it('keeps both sides of added Markdown lines and takes the base api/ file', () => {
		const start = {
			'ROADMAP.md': '# Roadmap\n\n- first\n\n- last\n',
			'api/x.api.d.ts': 'export type X = 1;\n',
		};
		const { head, base } = fork(
			start,
			{
				'ROADMAP.md': '# Roadmap\n\n- first\n\n- branch item\n\n- last\n',
				'api/x.api.d.ts': 'export type X = 2;\n',
			},
			{
				'ROADMAP.md': '# Roadmap\n\n- first\n\n- master item\n\n- last\n',
				'api/x.api.d.ts': 'export type X = 3;\n',
			}
		);
		const result = mergeBranch(repo, head, base, 'Merge main into feature');
		expect(result).toMatchObject({ status: 'merged', regenerate: ['api'] });
		expect(readFileSync(join(repo, 'ROADMAP.md'), 'utf8')).toContain(
			'- branch item\n\n- master item\n'
		);
		expect(readFileSync(join(repo, 'api/x.api.d.ts'), 'utf8')).toBe(
			'export type X = 3;\n'
		);
		expect(git('log', '-1', '--format=%P').split(' ')).toEqual([head, base]);
		expect(git('log', '-1', '--format=%s')).toBe('Merge main into feature');
	});

	it('leaves a code conflict for a person and changes nothing', () => {
		const { head, base } = fork(
			{ 'a.ts': 'const a = 1;\n', 'ROADMAP.md': '- x\n' },
			{ 'a.ts': 'const a = 2;\n', 'ROADMAP.md': '- x\n- y\n' },
			{ 'a.ts': 'const a = 3;\n', 'ROADMAP.md': '- x\n- z\n' }
		);
		const before = git('rev-parse', 'HEAD');
		expect(mergeBranch(repo, head, base, 'merge')).toEqual({
			status: 'conflict',
			files: ['ROADMAP.md', 'a.ts'],
			code: ['a.ts'],
		});
		expect(git('rev-parse', 'HEAD')).toBe(before);
		expect(git('status', '--porcelain')).toBe('');
	});

	it('leaves a Markdown conflict where a side changed a line', () => {
		const { head, base } = fork(
			{ 'ROADMAP.md': '- [ ] item\n' },
			{ 'ROADMAP.md': '- [x] item\n' },
			{ 'ROADMAP.md': '- [ ] item, reworded\n' }
		);
		expect(mergeBranch(repo, head, base, 'merge')).toMatchObject({
			status: 'conflict',
			code: ['ROADMAP.md'],
		});
		expect(git('status', '--porcelain')).toBe('');
	});

	it('merges a squashed base PR with its last head as the merge base', () => {
		// master: root -> squash(P). The branch: root -> P -> own change.
		const root = commit({ 'a.ts': 'one\ntwo\n' }, 'root');
		git('checkout', '-q', '-b', 'lower');
		const lowerHead = commit({ 'a.ts': 'ONE\ntwo\n' }, 'lower PR');
		git('checkout', '-q', '-b', 'upper');
		const head = commit({ 'a.ts': 'ONE!\ntwo\n' }, 'upper PR');
		git('checkout', '-q', 'main');
		const base = commit(
			{ 'a.ts': 'ONE\ntwo\n', 'b.ts': 'new\n' },
			'squash of lower PR'
		);
		expect(root).not.toBe(base);

		expect(mergeBranch(repo, head, base, 'merge')).toMatchObject({
			status: 'conflict',
		});
		expect(mergeBranch(repo, head, base, 'merge', lowerHead)).toMatchObject({
			status: 'merged',
		});
		expect(readFileSync(join(repo, 'a.ts'), 'utf8')).toBe('ONE!\ntwo\n');
		expect(readFileSync(join(repo, 'b.ts'), 'utf8')).toBe('new\n');
	});
});
