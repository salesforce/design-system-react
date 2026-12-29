/*
 * Build CHANGELOG.md release sections from merged pull requests.
 *
 * Pull requests do not edit CHANGELOG.md. Each PR writes its entries in a
 * `### Changelog` section of its body, under `#### Added`, `Changed`,
 * `Deprecated`, `Removed`, `Fixed` or `Security`. A `#### Release notes`
 * subsection holds instructions for the release PR author (for example, amend
 * an entry that is already in [Unreleased]); they go in the release PR body,
 * not in the file. `scripts/release.ts` calls `generateReleaseSection()` in the
 * release PR, so the maintainer reviews the generated text before it merges.
 *
 * A PR with no `### Changelog` section falls back to its conventional-commit
 * title: `feat` is Added, `fix` and `perf` are Fixed, and `!` is a **BREAKING**
 * Changed entry. Other types get no entry.
 *
 * Usage:
 *   tsx scripts/changelog.ts --section <version>
 *     Print the CHANGELOG.md section for <version>, with its PR link
 *     definitions, for `gh release create --notes-file`.
 */
import { execFileSync } from 'child_process';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';

export const SECTIONS = [
	'Added',
	'Changed',
	'Deprecated',
	'Removed',
	'Fixed',
	'Security',
] as const;
export type Section = (typeof SECTIONS)[number];
export type Entries = Record<Section, string[]>;

export interface PullRequest {
	number: number;
	title: string;
	body: string;
	url: string;
}

export interface ParsedBody {
	/** True when the body has a `Changelog` heading. */
	found: boolean;
	entries: Entries;
	notes: string[];
}

export interface Collected {
	entries: Entries;
	/** Release-notes items, each with the PR it came from. */
	notes: { number: number; text: string }[];
	/** PRs whose entry came from the title, not a `### Changelog` section. */
	fallbacks: number[];
	/** PRs with no entry (no section, and a title type that gets none). */
	skipped: number[];
	/** PRs that edited CHANGELOG.md themselves, so their entries are already in it. */
	inFile: number[];
	/** URL of each PR that has an entry, for the link definitions. */
	links: Map<number, string>;
}

const REPO = 'salesforce/design-system-react';
const REPO_URL = `https://github.com/${REPO}`;
const EMPTY = /^(none|n\/a|-)\.?$/i;

const emptyEntries = (): Entries => ({
	Added: [],
	Changed: [],
	Deprecated: [],
	Removed: [],
	Fixed: [],
	Security: [],
});

const isSection = (name: string): name is Section =>
	SECTIONS.some((s) => s === name);

const sectionName = (heading: string): Section | 'Release notes' | null => {
	const name = heading.trim().toLowerCase();
	if (name === 'release notes') return 'Release notes';
	return SECTIONS.find((s) => s.toLowerCase() === name) ?? null;
};

export interface MergedPr {
	number: number;
	/** The merge (or squash) commit. */
	sha: string;
}

/**
 * Merged PRs from `git log --format=%H%x09%s` output, oldest first, without
 * repeats. A line without a tab is read as a subject with no commit.
 */
export function mergedPrs(log: string): MergedPr[] {
	const prs: MergedPr[] = [];
	for (const line of log.split('\n').reverse()) {
		const tab = line.indexOf('\t');
		const sha = tab === -1 ? '' : line.slice(0, tab);
		const subject = tab === -1 ? line : line.slice(tab + 1);
		const match =
			subject.match(/^Merge pull request #(\d+) /) ??
			subject.match(/\(#(\d+)\)\s*$/);
		const n = match && Number(match[1]);
		if (n && !prs.some((pr) => pr.number === n)) prs.push({ number: n, sha });
	}
	return prs;
}

/** Read the `Changelog` section of a PR body. */
export function parseChangelogSection(body: string): ParsedBody {
	const result: ParsedBody = {
		found: false,
		entries: emptyEntries(),
		notes: [],
	};
	const lines = body
		.replace(/<!--[\s\S]*?-->/g, '')
		.replace(/\r\n/g, '\n')
		.split('\n');

	let level = 0;
	let items: string[] | null = null;

	for (const line of lines) {
		const heading = line.match(/^(#{1,6})\s+(.*?)\s*#*\s*$/);
		if (!result.found) {
			if (heading && /^changelog$/i.test(heading[2])) {
				result.found = true;
				level = heading[1].length;
			}
			continue;
		}
		if (/^\s*(-{3,}|\*{3,}|_{3,})\s*$/.test(line)) break;
		if (heading) {
			if (heading[1].length <= level) break;
			const name = sectionName(heading[2]);
			items =
				name === 'Release notes'
					? result.notes
					: name
						? result.entries[name]
						: null;
			continue;
		}
		if (!items) continue;
		const bullet = line.match(/^[-*+]\s+(.*)$/);
		if (bullet) {
			if (!EMPTY.test(bullet[1].trim())) items.push(bullet[1].trimEnd());
		} else if (line.trim() && items.length) {
			// A continuation line of the last entry.
			items[items.length - 1] += `\n${line.trimEnd()}`;
		}
	}
	return result;
}

/** The entry a PR title gives when its body has no `Changelog` section. */
export function titleFallback(
	title: string
): { section: Section; text: string } | null {
	const match = title.match(/^(\w+)(\([^)]*\))?(!)?:\s*(.+)$/);
	if (!match) return null;
	const [, type, , bang, description] = match;
	const text = description.charAt(0).toUpperCase() + description.slice(1);
	if (bang) return { section: 'Changed', text: `**BREAKING**: ${text}` };
	if (type === 'feat') return { section: 'Added', text };
	if (type === 'fix' || type === 'perf') return { section: 'Fixed', text };
	return null;
}

/**
 * Gather the entries of every PR, in order. A PR in `inFile` edited
 * CHANGELOG.md itself, so its entries are already in the file and it adds
 * nothing.
 */
export function collect(
	prs: PullRequest[],
	inFile: ReadonlySet<number> = new Set()
): Collected {
	const result: Collected = {
		entries: emptyEntries(),
		notes: [],
		fallbacks: [],
		skipped: [],
		inFile: [],
		links: new Map(),
	};
	for (const pr of prs) {
		if (inFile.has(pr.number)) {
			result.inFile.push(pr.number);
			continue;
		}
		const parsed = parseChangelogSection(pr.body ?? '');
		const add = (section: Section, text: string) => {
			result.entries[section].push(`${text} ([#${pr.number}])`);
			result.links.set(pr.number, pr.url);
		};
		if (parsed.found) {
			for (const section of SECTIONS)
				for (const text of parsed.entries[section]) add(section, text);
			for (const text of parsed.notes)
				result.notes.push({ number: pr.number, text });
			continue;
		}
		const fallback = titleFallback(pr.title);
		if (fallback) {
			add(fallback.section, fallback.text);
			result.fallbacks.push(pr.number);
		} else {
			result.skipped.push(pr.number);
		}
	}
	return result;
}

const UNRELEASED = /^## \[Unreleased\]\s*$/m;

/** Where the section that starts at `from` ends: the next `## ` heading or the link-definition footer. */
const sectionEnd = (text: string, from: number) => {
	const next = text.slice(from).search(/^(## |\[[^\]]+\]: \S)/m);
	return next === -1 ? text.length : from + next;
};

const trimBlank = (block: string[]) => {
	const copy = [...block];
	while (copy.length && !copy[0].trim()) copy.shift();
	while (copy.length && !copy[copy.length - 1].trim()) copy.pop();
	return copy;
};

/**
 * Turn `## [Unreleased]` into `## [version] - date` with the collected
 * entries added under it, and start a new empty `## [Unreleased]`. Returns
 * null when the changelog has no `## [Unreleased]` heading. Throws when the
 * changelog already has a `## [version]` section, so a hand-written section
 * is not duplicated.
 */
export function writeReleaseSection(
	changelog: string,
	version: string,
	date: string,
	collected: Collected,
	previousVersion?: string
): string | null {
	const start = changelog.search(UNRELEASED);
	if (start === -1) return null;
	if (
		changelog.split('\n').some((line) => line.startsWith(`## [${version}]`))
	) {
		throw new Error(
			`CHANGELOG.md already has a "## [${version}]" section. Move its content into [Unreleased] and remove its footer link, then run release-pr again.`
		);
	}
	const newline = changelog.indexOf('\n', start);
	const headingEnd = newline === -1 ? changelog.length : newline + 1;
	const end = sectionEnd(changelog, headingEnd);
	const unreleased = changelog.slice(headingEnd, end);

	// Split the [Unreleased] body into its preamble and ### subsections.
	const preamble: string[] = [];
	const existing = new Map<string, string[]>();
	let lines = preamble;
	for (const line of unreleased.split('\n')) {
		const heading = line.match(/^### (.+?)\s*$/);
		if (heading) {
			lines = existing.get(heading[1]) ?? [];
			existing.set(heading[1], lines);
			continue;
		}
		lines.push(line);
	}

	const names: string[] = [
		...SECTIONS,
		...[...existing.keys()].filter((k) => !isSection(k)),
	];
	const blocks: string[] = [];
	const intro = trimBlank(preamble);
	if (intro.length) blocks.push(intro.join('\n'));
	for (const name of names) {
		const added = isSection(name)
			? collected.entries[name].map((e) => `- ${e}`)
			: [];
		const body = [...trimBlank(existing.get(name) ?? []), ...added];
		if (body.length) blocks.push(`### ${name}\n\n${body.join('\n')}`);
	}

	const section = [`## [${version}] - ${date}`, ...blocks].join('\n\n');
	let result = `${changelog.slice(0, start)}## [Unreleased]\n\n${section}\n\n${changelog.slice(end)}`;

	// Footer link definitions: [Unreleased], the new version, and the PRs.
	const defs = [...collected.links].map(([n, url]) => `[#${n}]: ${url}`);
	const unreleasedLink =
		/^\[Unreleased\]: (\S*\/compare\/)\S+\.\.\.HEAD[ \t]*$/m;
	const match = result.match(unreleasedLink);
	if (match) {
		const versionLink = previousVersion
			? `[${version}]: ${match[1]}v${previousVersion}...v${version}`
			: `[${version}]: ${REPO_URL}/releases/tag/v${version}`;
		result = result.replace(
			unreleasedLink,
			[
				`[Unreleased]: ${match[1]}v${version}...HEAD`,
				versionLink,
				...defs,
			].join('\n')
		);
	} else if (defs.length) {
		result = `${result.trimEnd()}\n\n${defs.join('\n')}\n`;
	}
	return result.replace(/\n{3,}/g, '\n\n');
}

/** The body of the `## [version]` section, with the PR link definitions it uses. */
export function releaseSection(changelog: string, version: string): string {
	const escaped = version.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
	const match = changelog.match(
		new RegExp(`^## \\[${escaped}\\][^\n]*\n`, 'm')
	);
	if (!match || match.index === undefined)
		throw new Error(`CHANGELOG.md has no ${version} section`);
	const from = match.index + match[0].length;
	const body = changelog.slice(from, sectionEnd(changelog, from)).trim();
	const refs = new Set(body.match(/\[#\d+\]/g) ?? []);
	const defs = changelog.split('\n').filter((line) => {
		const ref = line.match(/^(\[#\d+\]): /);
		return ref !== null && refs.has(ref[1]);
	});
	return defs.length ? `${body}\n\n${defs.join('\n')}\n` : `${body}\n`;
}

function isPullRequest(value: unknown): value is PullRequest {
	return (
		typeof value === 'object' &&
		value !== null &&
		'number' in value &&
		typeof value.number === 'number' &&
		'title' in value &&
		typeof value.title === 'string' &&
		'url' in value &&
		typeof value.url === 'string'
	);
}

export interface GeneratedRelease {
	changelog: string;
	collected: Collected;
}

/**
 * Read the PRs merged in `range` (for example `v11.0.0-rc.3..origin/master`)
 * and return the new CHANGELOG.md text. Returns null when `changelog` has no
 * `## [Unreleased]` heading.
 */
export function generateReleaseSection(options: {
	changelog: string;
	range: string;
	version: string;
	previousVersion: string;
	date: string;
	cwd: string;
}): GeneratedRelease | null {
	if (!UNRELEASED.test(options.changelog)) return null;
	const run = (cmd: string, args: string[]) =>
		execFileSync(cmd, args, {
			cwd: options.cwd,
			encoding: 'utf8',
			stdio: ['pipe', 'pipe', 'inherit'],
		}).trim();
	const merged = mergedPrs(
		run('git', ['log', '--format=%H%x09%s', options.range])
	);
	// A PR whose own diff edited CHANGELOG.md already has its entries in it.
	const inFile = new Set(
		merged
			.filter(
				({ sha }) =>
					run('git', [
						'diff',
						'--name-only',
						`${sha}^1`,
						sha,
						'--',
						'CHANGELOG.md',
					]) !== ''
			)
			.map(({ number }) => number)
	);
	const prs = merged.map(({ number: n }): PullRequest => {
		const json: unknown = JSON.parse(
			run('gh', [
				'pr',
				'view',
				String(n),
				'--repo',
				REPO,
				'--json',
				'number,title,body,url',
			])
		);
		if (!isPullRequest(json)) throw new Error(`unexpected gh output for #${n}`);
		return json;
	});
	const collected = collect(prs, inFile);
	const changelog = writeReleaseSection(
		options.changelog,
		options.version,
		options.date,
		collected,
		options.previousVersion
	);
	return changelog === null ? null : { changelog, collected };
}

/** The release PR body text for the collected entries. */
export function releasePrSummary(collected: Collected): string {
	const list = (numbers: number[]) => numbers.map((n) => `#${n}`).join(', ');
	const parts: string[] = [];
	if (collected.notes.length) {
		parts.push(
			'### Release notes to apply before merging',
			'',
			...collected.notes.map(({ number, text }) => `- [ ] #${number}: ${text}`),
			''
		);
	}
	if (collected.fallbacks.length)
		parts.push(
			`Entries from the PR title (no \`### Changelog\` section): ${list(collected.fallbacks)}.`,
			''
		);
	if (collected.skipped.length)
		parts.push(`No changelog entry: ${list(collected.skipped)}.`, '');
	if (collected.inFile.length)
		parts.push(
			`Edited CHANGELOG.md directly, so already in [Unreleased]: ${list(collected.inFile)}.`,
			''
		);
	return parts.join('\n');
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
	const args = process.argv.slice(2);
	const index = args.indexOf('--section');
	const version = index === -1 ? undefined : args[index + 1];
	if (!version) {
		console.error('usage: tsx scripts/changelog.ts --section <version>');
		process.exit(1);
	}
	const path = fileURLToPath(new URL('../CHANGELOG.md', import.meta.url));
	process.stdout.write(releaseSection(readFileSync(path, 'utf8'), version));
}
