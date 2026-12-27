import { describe, expect, it } from 'vitest';
import {
	collect,
	mergedPrs,
	parseChangelogSection,
	releasePrSummary,
	releaseSection,
	titleFallback,
	writeReleaseSection,
} from '../changelog.ts';

const pr = (number, title, body = '') => ({
	number,
	title,
	body,
	url: `https://github.com/salesforce/design-system-react/pull/${number}`,
});

const BODY = `Fixes #

### Additional description

Some text.

### Changelog

<!--
#### Added
- this is a template comment and must be ignored
-->

#### Fixed

- \`Combobox\`: closes on a click outside
- \`Popover\`: clears the hover timer
  on unmount

#### Deprecated

- None

#### Release notes

- Update the existing \`Search\` entry

---

### CONTRIBUTOR checklist (do not remove)

- [ ] lint
`;

describe('mergedPrs', () => {
	it('reads merge and squash subjects, oldest first, without repeats', () => {
		const log = [
			'c\tMerge pull request #12 from salesforce/b',
			'b\tfix: something (#11)',
			'x\tchore: no PR here',
			'a\tMerge pull request #10 from salesforce/a',
			'0\tMerge pull request #12 from salesforce/b',
		].join('\n');
		expect(mergedPrs(log)).toEqual([
			{ number: 12, sha: '0' },
			{ number: 10, sha: 'a' },
			{ number: 11, sha: 'b' },
		]);
	});
});

describe('parseChangelogSection', () => {
	it('reads the subsections and release notes, and stops at the checklist', () => {
		const parsed = parseChangelogSection(BODY);
		expect(parsed.found).toBe(true);
		expect(parsed.entries.Fixed).toEqual([
			'`Combobox`: closes on a click outside',
			'`Popover`: clears the hover timer\n  on unmount',
		]);
		expect(parsed.entries.Added).toEqual([]);
		expect(parsed.entries.Deprecated).toEqual([]);
		expect(parsed.notes).toEqual(['Update the existing `Search` entry']);
	});

	it('reports no section when the body has no Changelog heading', () => {
		expect(
			parseChangelogSection('### Additional description\n\n- x').found
		).toBe(false);
	});

	it('treats a section with only None as found and empty', () => {
		const parsed = parseChangelogSection('## Changelog\n\nNone\n');
		expect(parsed.found).toBe(true);
		expect(Object.values(parsed.entries).flat()).toEqual([]);
	});
});

describe('titleFallback', () => {
	it.each([
		['feat(combobox): add a thing', 'Added', 'Add a thing'],
		['fix: repair a thing', 'Fixed', 'Repair a thing'],
		['perf: speed up', 'Fixed', 'Speed up'],
		['refactor!: rename X', 'Changed', '**BREAKING**: Rename X'],
	])('%s', (title, section, text) => {
		expect(titleFallback(title)).toEqual({ section, text });
	});

	it.each(['chore: tidy', 'docs: words', 'Bump x from 1 to 2'])(
		'%s gets no entry',
		(title) => {
			expect(titleFallback(title)).toBeNull();
		}
	);
});

const CHANGELOG = `# Changelog

Intro.

## [Unreleased]

### Added

- An entry already on master

### Fixed

- A fix already on master

## [1.0.0-rc.1] - 2026-12-01

### Fixed

- Old fix

[Unreleased]: https://github.com/salesforce/design-system-react/compare/v1.0.0-rc.1...HEAD
[1.0.0-rc.1]: https://github.com/salesforce/design-system-react/compare/v1.0.0-rc.0...v1.0.0-rc.1
`;

describe('writeReleaseSection', () => {
	const collected = collect([
		pr(5, 'fix(combobox): close on a click outside', BODY),
		pr(6, 'feat: add a widget'),
		pr(7, 'chore: tidy'),
	]);

	it('collects entries, notes, fallbacks and skipped PRs', () => {
		expect(collected.fallbacks).toEqual([6]);
		expect(collected.skipped).toEqual([7]);
		expect(collected.notes).toEqual([
			{ number: 5, text: 'Update the existing `Search` entry' },
		]);
		expect(releasePrSummary(collected)).toContain(
			'- [ ] #5: Update the existing `Search` entry'
		);
	});

	it('moves [Unreleased] into the version section and adds the entries', () => {
		const result = writeReleaseSection(
			CHANGELOG,
			'1.0.0-rc.2',
			'2026-12-27',
			collected,
			'1.0.0-rc.1'
		);
		expect(result).toBe(`# Changelog

Intro.

## [Unreleased]

## [1.0.0-rc.2] - 2026-12-27

### Added

- An entry already on master
- Add a widget ([#6])

### Fixed

- A fix already on master
- \`Combobox\`: closes on a click outside ([#5])
- \`Popover\`: clears the hover timer
  on unmount ([#5])

## [1.0.0-rc.1] - 2026-12-01

### Fixed

- Old fix

[Unreleased]: https://github.com/salesforce/design-system-react/compare/v1.0.0-rc.2...HEAD
[1.0.0-rc.2]: https://github.com/salesforce/design-system-react/compare/v1.0.0-rc.1...v1.0.0-rc.2
[#5]: https://github.com/salesforce/design-system-react/pull/5
[#6]: https://github.com/salesforce/design-system-react/pull/6
[1.0.0-rc.1]: https://github.com/salesforce/design-system-react/compare/v1.0.0-rc.0...v1.0.0-rc.1
`);
	});

	it('adds nothing for a PR that edited CHANGELOG.md itself', () => {
		const result = collect(
			[pr(8, 'fix: already in the file', BODY)],
			new Set([8])
		);
		expect(result.inFile).toEqual([8]);
		expect(Object.values(result.entries).flat()).toEqual([]);
		expect(releasePrSummary(result)).toContain('already in [Unreleased]: #8.');
	});

	it('returns null without an [Unreleased] heading', () => {
		expect(
			writeReleaseSection('# Changelog\n', '1.0.0', '2026-12-27', collected)
		).toBeNull();
	});

	it('throws when the version already has a section', () => {
		const changelog =
			'# Changelog\n\n## [Unreleased]\n\n## [1.0.0] - 2026-12-20\n\n- Hand-written\n';
		expect(() =>
			writeReleaseSection(changelog, '1.0.0', '2026-12-27', collected)
		).toThrow('already has a "## [1.0.0]" section');
	});

	it('releaseSection prints one section with its PR link definitions', () => {
		const written = writeReleaseSection(
			CHANGELOG,
			'1.0.0-rc.2',
			'2026-12-27',
			collected,
			'1.0.0-rc.1'
		);
		const section = releaseSection(written, '1.0.0-rc.2');
		expect(section.startsWith('### Added')).toBe(true);
		expect(section).not.toContain('Old fix');
		expect(section).toContain(
			'[#5]: https://github.com/salesforce/design-system-react/pull/5'
		);
		expect(() => releaseSection(written, '9.9.9')).toThrow(/no 9.9.9 section/);
	});
});
