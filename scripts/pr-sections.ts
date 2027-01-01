/*
 * Read a named section of a pull request body, such as `### Changelog`.
 *
 * Pull requests write release text in their body, not in shared files, so
 * that parallel PRs do not conflict. The release PR collects these sections
 * (see scripts/changelog.ts).
 *
 * A section starts at a heading whose text is the section name (any level,
 * any case). It ends at a horizontal rule or at the next heading of the same
 * or a higher level. HTML comments are ignored, so the PR template can explain
 * a section in a comment.
 */

/** A bullet that means "no entry": `None`, `N/A` or `-`. */
export const EMPTY = /^(none|n\/a|-)\.?$/i;

export interface BodySection {
	/** True when the body has a heading with the section name. */
	found: boolean;
	/** Bullets before the first subheading. */
	items: string[];
	/**
	 * Bullets under each subheading, in body order. The key is the subheading
	 * text as written. A subheading that repeats adds to the same list.
	 */
	groups: Map<string, string[]>;
}

/**
 * Read the bullets of section `name` in a PR body. A line that is not a
 * bullet continues the bullet above it; a "None" bullet is left out.
 */
export function parseBodySection(body: string, name: string): BodySection {
	const result: BodySection = { found: false, items: [], groups: new Map() };
	const lines = body
		.replace(/<!--[\s\S]*?-->/g, '')
		.replace(/\r\n/g, '\n')
		.split('\n');
	const wanted = name.trim().toLowerCase();

	let level = 0;
	let items = result.items;

	for (const line of lines) {
		const heading = line.match(/^(#{1,6})\s+(.*?)\s*#*\s*$/);
		if (!result.found) {
			if (heading && heading[2].toLowerCase() === wanted) {
				result.found = true;
				level = heading[1].length;
			}
			continue;
		}
		if (/^\s*(-{3,}|\*{3,}|_{3,})\s*$/.test(line)) break;
		if (heading) {
			if (heading[1].length <= level) break;
			const group = heading[2].trim();
			items = result.groups.get(group) ?? [];
			result.groups.set(group, items);
			continue;
		}
		const bullet = line.match(/^[-*+]\s+(.*)$/);
		if (bullet) {
			if (!EMPTY.test(bullet[1].trim())) items.push(bullet[1].trimEnd());
		} else if (line.trim() && items.length) {
			items[items.length - 1] += `\n${line.trimEnd()}`;
		}
	}
	return result;
}
