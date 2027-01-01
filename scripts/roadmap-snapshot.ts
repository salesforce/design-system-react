/**
 * ROADMAP.md updates for the release PR (scripts/release.ts):
 *
 * - the version in the banner ("the latest release is `<version>`"),
 * - the date in the "## Status Snapshot (<date>)" heading,
 * - the counts line between the `<!-- release-pr:counts -->` markers.
 *
 * The counts come from the file list (`git ls-files`), so the release script
 * does not run the tests. The globs match the Vitest projects in
 * vitest.config.ts; change both together.
 */

export interface SnapshotCounts {
	stories: number;
	unit: number;
	browser: number;
	scripts: number;
	typeTests: number;
}

const STORY = /^components\/(?:.+\/)?__docs__\/[^/]+\.stories\.(?:jsx|tsx)$/;
const UNIT =
	/^(?:components|utilities)\/(?:.+\/)?__tests__\/[^/]+\.(?:test|spec)\.(?:ts|tsx|js|jsx)$/;
const BROWSER =
	/^components\/(?:.+\/)?__tests__\/[^/]+\.browser\.test\.(?:ts|tsx|js|jsx)$/;
const SCRIPTS = /^(?:scripts|eslint-rules)\/__tests__\/[^/]+\.test\.mjs$/;
const TYPE_TEST = /\.type-test\.tsx$/;

export const countFiles = (paths: readonly string[]): SnapshotCounts => {
	const count = (test: (path: string) => boolean) => paths.filter(test).length;
	return {
		stories: count((p) => STORY.test(p)),
		unit: count((p) => UNIT.test(p) && !BROWSER.test(p)),
		browser: count((p) => BROWSER.test(p)),
		scripts: count((p) => SCRIPTS.test(p)),
		typeTests: count((p) => TYPE_TEST.test(p)),
	};
};

export const countsLine = (version: string, c: SnapshotCounts): string =>
	`**Counts at \`${version}\`:** ${c.stories} component story files; ` +
	`${c.unit + c.browser + c.scripts} Vitest files (${c.unit} jsdom \`unit\`, ` +
	`${c.browser} Playwright \`browser\`, ${c.scripts} Node \`scripts\`); ` +
	`${c.typeTests} type-test files.`;

const BANNER = /(the latest release is `)([^`]+)(`)/;
const HEADING = /^(## Status Snapshot \()\d{4}-\d{2}-\d{2}(\))$/m;
const COUNTS =
	/(<!-- release-pr:counts -->)[\s\S]*?(<!-- \/release-pr:counts -->)/;

export interface RoadmapUpdate {
	/** The banner version before the update. */
	from: string;
	roadmap: string;
	/** The new counts line, when the file has the counts markers. */
	counts?: string;
}

/**
 * Returns `undefined` when the file has no banner (for example on 0.10.x).
 * The heading date and the counts change only when they are in the file.
 */
export const updateRoadmap = (
	roadmap: string,
	{
		version,
		date,
		files,
	}: { version: string; date: string; files: readonly string[] }
): RoadmapUpdate | undefined => {
	const match = roadmap.match(BANNER);
	if (!match) return undefined;
	const counts = COUNTS.test(roadmap)
		? countsLine(version, countFiles(files))
		: undefined;
	let next = roadmap
		.replace(BANNER, `$1${version}$3`)
		.replace(HEADING, `$1${date}$2`);
	if (counts) next = next.replace(COUNTS, `$1\n\n${counts}\n\n$2`);
	return { from: match[2], roadmap: next, counts };
};
