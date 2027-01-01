import { describe, expect, it } from 'vitest';
import { countFiles, countsLine, updateRoadmap } from '../roadmap-snapshot.ts';

const FILES = [
	'components/button/__docs__/button.stories.tsx',
	'components/button/__docs__/button-recipes.stories.jsx',
	'.storybook/introduction/Introduction.stories.jsx',
	'components/button/__tests__/button.test.jsx',
	'components/button/__tests__/button.spec.tsx',
	'components/__tests__/story-snapshots.test.jsx',
	'components/button/__tests__/button.browser.test.jsx',
	'utilities/__tests__/tabbable.test.ts',
	'scripts/__tests__/release.test.mjs',
	'eslint-rules/__tests__/no-deprecated.test.mjs',
	'scripts/__tests__/helper.mjs',
	'components/button/button.type-test.tsx',
	'components/button/button.tsx',
];

const ROADMAP = [
	'> v11 is on `rc`; the latest release is `11.0.0-rc.4`.',
	'',
	'## Status Snapshot (2026-12-29)',
	'',
	'<!-- release-pr:counts -->',
	'',
	'old',
	'',
	'<!-- /release-pr:counts -->',
	'',
	'## Prioritized Plan',
	'',
].join('\n');

describe('countFiles', () => {
	it('counts files with the Vitest project globs', () => {
		expect(countFiles(FILES)).toEqual({
			stories: 2,
			unit: 4,
			browser: 1,
			scripts: 2,
			typeTests: 1,
		});
	});
});

describe('countsLine', () => {
	it('names the version and adds up the Vitest files', () => {
		expect(countsLine('11.0.0-rc.5', countFiles(FILES))).toBe(
			'**Counts at `11.0.0-rc.5`:** 2 component story files; 7 Vitest files (4 jsdom `unit`, 1 Playwright `browser`, 2 Node `scripts`); 1 type-test files.'
		);
	});
});

describe('updateRoadmap', () => {
	const options = { version: '11.0.0-rc.5', date: '2027-01-06', files: FILES };

	it('updates the banner, the snapshot date and the counts', () => {
		const result = updateRoadmap(ROADMAP, options);
		expect(result?.from).toBe('11.0.0-rc.4');
		expect(result?.counts).toBe(countsLine('11.0.0-rc.5', countFiles(FILES)));
		expect(result?.roadmap).toBe(
			ROADMAP.replace('rc.4', 'rc.5')
				.replace('(2026-12-29)', '(2027-01-06)')
				.replace('\nold\n', `\n${result?.counts}\n`)
		);
	});

	it('updates only the banner when there is no snapshot', () => {
		const roadmap = 'the latest release is `11.0.0-rc.4`.\n';
		expect(updateRoadmap(roadmap, options)).toEqual({
			from: '11.0.0-rc.4',
			roadmap: 'the latest release is `11.0.0-rc.5`.\n',
			counts: undefined,
		});
	});

	it('returns undefined when there is no banner', () => {
		expect(updateRoadmap('# Roadmap\n', options)).toBeUndefined();
	});
});
