/*
 * Add the `### Migration` entries of merged PRs to docs/migration-v11.md.
 *
 * Pull requests do not add rows to the migration guide, because parallel PRs
 * then conflict on it. Each PR writes its new entries in a `### Migration`
 * section of its body, with one `#### <heading>` for each component:
 *
 *   ### Migration
 *
 *   #### `Combobox`
 *
 *   - **Breaking**: `singleInputDisabled` → `disabled`
 *
 * `scripts/release.ts` calls `addMigrationEntries()` in the release PR. It adds
 * each bullet to the end of the matching `### <heading>` under
 * `## Per-component changes`, and adds a missing heading in name order. A PR
 * still edits an entry that is already in the guide in the file itself.
 */
import { parseBodySection } from './pr-sections.ts';

export interface MigrationEntry {
	number: number;
	heading: string;
	text: string;
}

export interface PendingEntry extends MigrationEntry {
	/** Why the entry was not added; the release PR lists it as a to-do. */
	reason: string;
}

export interface MigrationResult {
	guide: string;
	added: MigrationEntry[];
	pending: PendingEntry[];
}

const SECTION = /^## Per-component changes\s*$/;
/** The group for a change that applies to several components. It sorts first. */
export const SEVERAL = 'Several components';

/** The name a heading sorts by: `` `Combobox` `` sorts as Combobox. */
const sortKey = (heading: string) =>
	heading === SEVERAL ? '' : heading.replace(/`/g, '').toLowerCase();

/**
 * Where `## Per-component changes` is in the guide's lines: `start` is the
 * heading (-1 when there is none), and its body is `lines.slice(after, end)`.
 */
const perComponentSection = (lines: readonly string[]) => {
	const start = lines.findIndex((line) => SECTION.test(line));
	const after = start === -1 ? -1 : start + 1;
	const endOffset =
		after === -1 ? -1 : lines.slice(after).findIndex((l) => /^## /.test(l));
	const end = endOffset === -1 ? lines.length : after + endOffset;
	return { start, after, end };
};

const trimEndBlank = (lines: string[]) => {
	const copy = [...lines];
	while (copy.length && !copy[copy.length - 1].trim()) copy.pop();
	return copy;
};

/**
 * The headings a migration entry can use: `` `Combobox` `` for each name that
 * `components/index.ts` exports, "Several components", and each `###`
 * heading that is already under `## Per-component changes` (for example a
 * removed component). The `###` headings in other sections of the guide, such
 * as the platform changes, are not component headings.
 */
export function knownHeadings(
	componentsIndex: string,
	guide = ''
): Set<string> {
	const names = new Set([SEVERAL]);
	const lines = guide.split('\n');
	const { start, after, end } = perComponentSection(lines);
	if (start !== -1)
		for (const line of lines.slice(after, end)) {
			const heading = line.match(/^### (.+?)\s*$/);
			if (heading) names.add(heading[1]);
		}
	for (const match of componentsIndex.matchAll(
		/^export\s+(?:type\s+)?\{([^}]*)\}/gm
	)) {
		for (const part of match[1].split(',')) {
			const name = part
				.trim()
				.replace(/^type\s+/, '')
				.split(/\s+as\s+/)
				.pop();
			if (name && /^[A-Z]\w*$/.test(name)) names.add(`\`${name}\``);
		}
	}
	return names;
}

/**
 * Add the entries from each PR's `### Migration` section, in PR order. When
 * `known` is given, an entry under any other heading is not added and is
 * returned in `pending`, so a typo does not make a new section.
 */
export function addMigrationEntries(
	guide: string,
	prs: readonly { number: number; body: string }[],
	known?: ReadonlySet<string>
): MigrationResult {
	const entries: MigrationEntry[] = [];
	const pending: PendingEntry[] = [];
	for (const pr of prs) {
		const section = parseBodySection(pr.body ?? '', 'Migration');
		for (const text of section.items)
			pending.push({
				number: pr.number,
				heading: '',
				text,
				reason: 'no `####` component heading',
			});
		for (const [heading, items] of section.groups)
			for (const text of items) {
				if (known && !known.has(heading))
					pending.push({
						number: pr.number,
						heading,
						text,
						reason:
							'the heading is not a component export or a heading in the guide',
					});
				else entries.push({ number: pr.number, heading, text });
			}
	}
	if (!entries.length) return { guide, added: [], pending };

	const lines = guide.split('\n');
	const { start, after, end } = perComponentSection(lines);
	const body = after === -1 ? [] : lines.slice(after, end);
	if (start === -1 || !body.some((line) => line.startsWith('### '))) {
		const reason =
			start === -1
				? 'the guide has no `## Per-component changes` section'
				: '`## Per-component changes` has no `###` component headings';
		return {
			guide,
			added: [],
			pending: [...entries.map((e) => ({ ...e, reason })), ...pending],
		};
	}

	// Split the section into its intro and one block for each ### heading.
	const intro: string[] = [];
	const blocks: { heading: string; lines: string[] }[] = [];
	for (const line of body) {
		const heading = line.match(/^### (.+?)\s*$/);
		if (heading) blocks.push({ heading: heading[1], lines: [] });
		else (blocks.length ? blocks[blocks.length - 1].lines : intro).push(line);
	}
	for (const entry of entries) {
		let block = blocks.find((b) => b.heading === entry.heading);
		if (!block) {
			block = { heading: entry.heading, lines: [] };
			const key = sortKey(entry.heading);
			const at = blocks.findIndex((b) => sortKey(b.heading) > key);
			blocks.splice(at === -1 ? blocks.length : at, 0, block);
		}
		const [first, ...rest] = entry.text.split('\n');
		const current = trimEndBlank(block.lines);
		// A blank line after the heading, or after text that is not a list.
		const last = current[current.length - 1];
		const gap = last === undefined || !/^(\s*[-*+]\s|\s+\S)/.test(last);
		block.lines = [...current, ...(gap ? [''] : []), `- ${first}`, ...rest];
	}

	// One blank line before each heading, as prettier writes it.
	const section = [
		...trimEndBlank(intro),
		...blocks.flatMap((b) => [
			'',
			`### ${b.heading}`,
			...trimEndBlank(b.lines),
		]),
	];
	const tail = lines.slice(end);
	const result = [
		...lines.slice(0, after),
		...trimEndBlank(section),
		...(tail.length ? ['', ...tail] : ['']),
	].join('\n');
	return { guide: result, added: entries, pending };
}

/** The release PR body text for the migration entries. */
export function migrationSummary(result: MigrationResult): string {
	const parts: string[] = [];
	if (result.added.length)
		parts.push(
			'Migration guide entries added to `docs/migration-v11.md`:',
			'',
			...result.added.map(
				({ number, heading, text }) => `- #${number} ${heading}: ${text}`
			),
			''
		);
	if (result.pending.length)
		parts.push(
			'### Migration entries to add by hand before merging',
			'',
			...result.pending.map(
				({ number, heading, text, reason }) =>
					`- [ ] #${number}${heading ? ` ${heading}` : ''}: ${text} (${reason})`
			),
			''
		);
	return parts.join('\n');
}
