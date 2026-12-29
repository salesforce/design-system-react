/*
 * The parts of `npm run a11y:screen-reader` that do not need VoiceOver: the
 * steps data, the story URLs, the phrase match, and the report. The VoiceOver
 * run itself is macOS-only; see docs/screen-reader-checks.md.
 */
import { existsSync, readdirSync, readFileSync } from 'fs';
import { join } from 'path';
import { fileURLToPath } from 'url';
import { describe, expect, it } from 'vitest';

import { collect } from '../a11y-coverage.ts';
import {
	checkMatched,
	draftRecords,
	logName,
	matchStep,
	parseArgs,
	renderLog,
	renderReport,
	selectChecks,
	storyId,
	storyUrl,
} from '../screen-reader-check.ts';
import { CHECKS } from '../screen-reader-check/steps.ts';

const root = fileURLToPath(new URL('../..', import.meta.url));

const env = {
	date: '2026-12-29',
	screenReader: 'VoiceOver (macOS 26.2)',
	browser: 'Safari 26.2',
};

/** The story exports and title of each component's `__docs__` story files. */
const storyFiles = (component) => {
	const dir = join(root, 'components', component, '__docs__');
	if (!existsSync(dir)) return [];
	return readdirSync(dir)
		.filter((name) => /\.stories\.[jt]sx?$/.test(name))
		.map((name) => {
			const source = readFileSync(join(dir, name), 'utf8');
			return {
				title: source.match(/title: '([^']+)'/)?.[1],
				exports: [...source.matchAll(/^export const (\w+)/gm)].map(
					(match) => match[1]
				),
			};
		});
};

describe('steps', () => {
	it.each(
		CHECKS.map((check) => [`${check.component} / ${check.story}`, check])
	)('%s names a story that exists', (name, check) => {
		const file = storyFiles(check.component).find(
			(story) => story.title === check.title
		);
		expect(file, `no story file with title ${check.title}`).toBeDefined();
		expect(file.exports).toContain(check.story);
	});

	it('has a check for each component that opens or expands', () => {
		const opens = collect()
			.filter((row) => row.opens)
			.map((row) => row.name);
		const checked = new Set(CHECKS.map((check) => check.component));
		expect(opens.filter((name) => !checked.has(name))).toEqual([]);
	});

	it('puts the components with an open-state axe test in the basic group', () => {
		const withAxe = collect()
			.filter((row) => row.opens && row.axeFiles.length)
			.map((row) => row.name);
		const basic = new Set(
			CHECKS.filter((check) => check.group === 'basic').map(
				(check) => check.component
			)
		);
		expect(withAxe.filter((name) => !basic.has(name))).toEqual([]);
	});

	it('gives every step an action and an expectation', () => {
		for (const check of CHECKS)
			for (const step of check.steps) {
				expect(step.actions.length).toBeGreaterThan(0);
				expect(step.expect).not.toBe('');
			}
	});
});

describe('storyId and storyUrl', () => {
	it('uses the id that Storybook gives the export', () => {
		expect(storyId({ title: 'Components/WelcomeMat', story: 'Default2' })).toBe(
			'components-welcomemat--default-2'
		);
		expect(
			storyId({ title: 'Components/Combobox', story: 'ReadonlySingle' })
		).toBe('components-combobox--readonly-single');
	});

	it('opens the story iframe on the given Storybook', () => {
		expect(
			storyUrl(
				{ title: 'Components/ButtonGroup', story: 'WithMoreIcon' },
				'http://localhost:6007/'
			)
		).toBe(
			'http://localhost:6007/iframe.html?id=components-buttongroup--with-more-icon&viewMode=story'
		);
	});
});

describe('parseArgs and selectChecks', () => {
	it('runs the basic group by default', () => {
		const options = parseArgs([]);
		expect(options.group).toBe('basic');
		const selected = selectChecks(CHECKS, options);
		expect(selected.length).toBeGreaterThan(0);
		expect(selected.every((check) => check.group === 'basic')).toBe(true);
	});

	it('selects components from any group', () => {
		const selected = selectChecks(
			CHECKS,
			parseArgs(['--components', 'combobox, welcome-mat'])
		);
		expect([...new Set(selected.map((check) => check.component))]).toEqual([
			'combobox',
			'welcome-mat',
		]);
	});

	it('runs every check with --group all', () => {
		expect(selectChecks(CHECKS, parseArgs(['--group', 'all']))).toEqual(CHECKS);
	});

	it('rejects an unknown component, group or a missing value', () => {
		expect(() =>
			selectChecks(CHECKS, parseArgs(['--components', 'nope']))
		).toThrow(/No checks for: nope/);
		expect(() => parseArgs(['--group', 'some'])).toThrow(/--group must be/);
		expect(() => parseArgs(['--components'])).toThrow(/needs a value/);
	});
});

const step = {
	do: 'Tab to the button.',
	actions: [{ press: 'Tab' }],
	expect: 'The name and "pop-up button".',
	match: [/Dropdown Click/i, /pop-?up button/i],
};

describe('matchStep', () => {
	it('matches when each pattern matches some phrase', () => {
		expect(
			matchStep(step, ['Dropdown Click', 'menu pop-up button']).missing
		).toEqual([]);
	});

	it('lists the patterns that no phrase matched', () => {
		expect(matchStep(step, ['button']).missing).toEqual(step.match);
	});
});

const check = {
	component: 'menu-dropdown',
	title: 'Components/MenuDropdown',
	story: 'Base',
	group: 'basic',
	steps: [step],
};

describe('report', () => {
	const matched = {
		check,
		steps: [matchStep(step, ['Dropdown Click, pop-up button'])],
	};
	const missed = { check, steps: [matchStep(step, [])] };

	it('names the log after the component and story', () => {
		expect(logName(check)).toBe('menu-dropdown--base.txt');
		expect(logName({ ...check, story: 'WithCheckmark' })).toBe(
			'menu-dropdown--with-checkmark.txt'
		);
	});

	it('writes the phrases and the patterns with no match in the log', () => {
		const log = renderLog(missed);
		expect(log).toContain('Step 1: Tab to the button.');
		expect(log).toContain('(VoiceOver said nothing)');
		expect(log).toContain('No match: /Dropdown Click/i, /pop-?up button/i');
		expect(renderLog(matched)).toContain('  > Dropdown Click, pop-up button');
	});

	it('counts the matched steps in the report', () => {
		const report = renderReport(
			[matched, { ...missed, error: 'timeout' }],
			env
		);
		expect(report).toContain('VoiceOver (macOS 26.2), Safari 26.2.');
		expect(report).toContain('| `menu-dropdown` | Base | 1 of 1 |');
		expect(report).toContain('| `menu-dropdown` | Base | Stopped: timeout |');
	});

	it('drafts one agent record for each component, with issues if any story missed', () => {
		expect(checkMatched(matched)).toBe(true);
		expect(checkMatched(missed)).toBe(false);
		expect(draftRecords([matched], env)).toEqual({
			'menu-dropdown': { ...env, by: 'agent', result: 'pass' },
		});
		expect(draftRecords([missed, matched], env)['menu-dropdown'].result).toBe(
			'issues'
		);
	});
});
