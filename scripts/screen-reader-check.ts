/**
 * Run the VoiceOver + Safari checks in scripts/screen-reader-check/steps.ts
 * against the local Storybook, and save what VoiceOver says.
 *
 *   npm run storybook                      # in a second terminal
 *   npm run a11y:screen-reader             # the `basic` group
 *   npm run a11y:screen-reader -- --group composite
 *   npm run a11y:screen-reader -- --components combobox,menu-dropdown
 *
 * macOS only, after the one-time setup in docs/screen-reader-checks.md.
 * VoiceOver controls the Mac while it runs: do not use the Mac until it ends.
 *
 * It writes screen-reader-results/<date>/: one log for each story, report.md
 * (a match or no-match result for each step), and records.json (draft
 * records for docs/accessibility-screen-reader-checks.json). A person or an
 * agent reads the logs, sets each record's result, and then copies the
 * records. See docs/screen-reader-checks.md.
 */
import { execFileSync } from 'child_process';
import { mkdirSync, writeFileSync } from 'fs';
import { join } from 'path';
import { fileURLToPath } from 'url';
import { storyNameFromExport, toId } from 'storybook/internal/csf';

import type { ScreenReaderCheck } from './a11y-coverage.ts';
import {
	CHECKS,
	type Action,
	type Check,
	type Step,
} from './screen-reader-check/steps.ts';

export const COMMAND = 'npm run a11y:screen-reader';
export const RESULTS = 'screen-reader-results';
export const DEFAULT_BASE_URL = 'http://localhost:6007';

const root = fileURLToPath(new URL('..', import.meta.url));

export const storyId = (check: Pick<Check, 'title' | 'story'>): string =>
	toId(check.title, storyNameFromExport(check.story));

export const storyUrl = (
	check: Pick<Check, 'title' | 'story'>,
	baseUrl = DEFAULT_BASE_URL
): string =>
	`${baseUrl.replace(/\/$/, '')}/iframe.html?id=${storyId(check)}&viewMode=story`;

export interface Options {
	group: Check['group'] | 'all';
	components?: string[];
	baseUrl: string;
}

export function parseArgs(argv: string[]): Options {
	const value = (flag: string) => {
		const index = argv.indexOf(flag);
		if (index === -1) return undefined;
		const next = argv[index + 1];
		if (next === undefined || next.startsWith('--'))
			throw new Error(`${flag} needs a value.`);
		return next;
	};
	const group = value('--group') ?? 'basic';
	if (group !== 'basic' && group !== 'composite' && group !== 'all')
		throw new Error(`--group must be basic, composite or all, not "${group}".`);
	const components = value('--components')
		?.split(',')
		.map((name) => name.trim())
		.filter(Boolean);
	return {
		group,
		components,
		baseUrl: value('--base-url') ?? DEFAULT_BASE_URL,
	};
}

/** `--components` selects from every group; else `--group` selects. */
export function selectChecks(
	checks: Check[],
	options: Pick<Options, 'group' | 'components'>
): Check[] {
	if (options.components?.length) {
		const known = new Set(checks.map((check) => check.component));
		const unknown = options.components.filter((name) => !known.has(name));
		if (unknown.length)
			throw new Error(
				`No checks for: ${unknown.join(', ')}. Known: ${[...known].join(', ')}.`
			);
		return checks.filter((check) =>
			options.components?.includes(check.component)
		);
	}
	return checks.filter(
		(check) => options.group === 'all' || check.group === options.group
	);
}

export interface StepResult {
	step: Step;
	phrases: string[];
	/** The `match` patterns that no phrase matched. */
	missing: RegExp[];
}

export interface CheckResult {
	check: Check;
	steps: StepResult[];
	/** Set when the check stopped early, for example when Safari did not load the story. */
	error?: string;
}

export const matchStep = (step: Step, phrases: string[]): StepResult => ({
	step,
	phrases,
	missing: step.match.filter(
		(pattern) => !phrases.some((phrase) => pattern.test(phrase))
	),
});

export const checkMatched = (result: CheckResult): boolean =>
	!result.error && result.steps.every((step) => step.missing.length === 0);

export interface Environment {
	/** YYYY-MM-DD */
	date: string;
	/** For example "VoiceOver (macOS 26.2)". */
	screenReader: string;
	/** For example "Safari 26.2". */
	browser: string;
}

export const logName = (check: Check): string =>
	`${check.component}--${storyNameFromExport(check.story).toLowerCase().replace(/\W+/g, '-')}.txt`;

export function renderLog(result: CheckResult): string {
	const lines = [`${result.check.title} / ${result.check.story}`, ''];
	result.steps.forEach(({ step, phrases, missing }, index) => {
		lines.push(`Step ${index + 1}: ${step.do}`);
		lines.push(`Expect: ${step.expect}`);
		lines.push(
			...(phrases.length
				? phrases.map((phrase) => `  > ${phrase}`)
				: ['  (VoiceOver said nothing)'])
		);
		if (missing.length)
			lines.push(`  No match: ${missing.map(String).join(', ')}`);
		lines.push('');
	});
	if (result.error) lines.push(`Stopped: ${result.error}`, '');
	return lines.join('\n');
}

export function renderReport(results: CheckResult[], env: Environment): string {
	const lines = [
		`# Screen-reader check, ${env.date}`,
		'',
		`${env.screenReader}, ${env.browser}. Made by \`${COMMAND}\`.`,
		'',
		'A "match" means that each pattern in the step matched a spoken phrase. It is not a pass.',
		'Read each log next to its "Expect" text, then set the result in records.json.',
		'',
		'| Component | Story | Steps matched | Log |',
		'| --- | --- | --- | --- |',
	];
	for (const result of results) {
		const matched = result.steps.filter(
			(step) => step.missing.length === 0
		).length;
		const total = result.check.steps.length;
		const cell = result.error
			? `Stopped: ${result.error}`
			: `${matched} of ${total}`;
		lines.push(
			`| \`${result.check.component}\` | ${result.check.story} | ${cell} | [log](${logName(result.check)}) |`
		);
	}
	lines.push('');
	return lines.join('\n');
}

/**
 * One draft record for each component. A component with more than one story
 * gets "issues" if any of its stories has a step with no match. The result is
 * a starting point: the reviewer changes it after reading the logs.
 */
export function draftRecords(
	results: CheckResult[],
	env: Environment
): Record<string, ScreenReaderCheck> {
	const records: Record<string, ScreenReaderCheck> = {};
	for (const result of results) {
		const previous = records[result.check.component];
		const outcome =
			previous?.result === 'issues' || !checkMatched(result)
				? 'issues'
				: 'pass';
		records[result.check.component] = {
			date: env.date,
			by: 'agent',
			screenReader: env.screenReader,
			browser: env.browser,
			result: outcome,
		};
	}
	return records;
}

export const localDate = (date = new Date()): string =>
	[date.getFullYear(), date.getMonth() + 1, date.getDate()]
		.map((part) => String(part).padStart(2, '0'))
		.join('-');

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const osascript = (script: string) =>
	execFileSync('osascript', ['-e', script], { encoding: 'utf8' }).trim();

function environment(): Environment {
	const macOS = execFileSync('sw_vers', ['-productVersion'], {
		encoding: 'utf8',
	}).trim();
	const safari = execFileSync(
		'defaults',
		[
			'read',
			'/Applications/Safari.app/Contents/Info',
			'CFBundleShortVersionString',
		],
		{ encoding: 'utf8' }
	).trim();
	return {
		date: localDate(),
		screenReader: `VoiceOver (macOS ${macOS})`,
		browser: `Safari ${safari}`,
	};
}

async function main() {
	if (process.platform !== 'darwin') {
		console.error(`${COMMAND} needs macOS: it drives VoiceOver in Safari.`);
		process.exit(1);
	}
	let options: Options;
	let checks: Check[];
	try {
		options = parseArgs(process.argv.slice(2));
		checks = selectChecks(CHECKS, options);
	} catch (error) {
		console.error(error instanceof Error ? error.message : error);
		process.exit(1);
	}
	try {
		const response = await fetch(`${options.baseUrl}/iframe.html`);
		if (!response.ok) throw new Error(String(response.status));
	} catch {
		console.error(
			`Storybook is not running at ${options.baseUrl}. Run \`npm run storybook\` first.`
		);
		process.exit(1);
	}

	const { voiceOver, macOSActivate, MacOSApplications } =
		await import('@guidepup/guidepup');
	const env = environment();
	const dir = join(root, RESULTS, env.date);
	mkdirSync(dir, { recursive: true });

	/** Wait until VoiceOver stops speaking: the log has not changed for `quiet` ms. */
	const settledPhrases = async (
		quiet = 1000,
		timeout = 8000
	): Promise<string[]> => {
		const start = Date.now();
		let last = await voiceOver.spokenPhraseLog();
		let changed = Date.now();
		while (Date.now() - start < timeout) {
			await sleep(250);
			const now = await voiceOver.spokenPhraseLog();
			if (now.length !== last.length) {
				last = now;
				changed = Date.now();
			} else if (Date.now() - changed >= quiet) break;
		}
		return last.filter((phrase) => phrase.trim() !== '');
	};

	const perform = async (action: Action) => {
		if ('press' in action) {
			for (let i = 0; i < (action.times ?? 1); i++) {
				await voiceOver.press(action.press);
				await sleep(300);
			}
		} else if ('next' in action) {
			for (let i = 0; i < action.next; i++) await voiceOver.next();
		} else if ('nextUntil' in action) {
			for (let i = 0; i < action.max; i++) {
				await voiceOver.next();
				if (action.nextUntil.test(await voiceOver.lastSpokenPhrase())) break;
			}
		} else {
			await sleep(action.wait);
		}
	};

	const results: CheckResult[] = [];
	try {
		await voiceOver.start();
	} catch (error) {
		console.error(
			`VoiceOver did not start: ${error instanceof Error ? error.message : error}\n` +
				'Do the one-time setup in docs/screen-reader-checks.md (npx @guidepup/setup, and the macOS permissions).'
		);
		process.exit(1);
	}
	try {
		for (const check of checks) {
			const url = storyUrl(check, options.baseUrl);
			console.log(`${check.component} / ${check.story}: ${url}`);
			const result: CheckResult = { check, steps: [] };
			try {
				await macOSActivate(MacOSApplications.Safari);
				osascript(
					`tell application "Safari"\n` +
						`if (count of windows) is 0 then make new document\n` +
						`set URL of front document to "${url}"\n` +
						`end tell`
				);
				await sleep(4000);
				await settledPhrases();
				for (const step of check.steps) {
					await voiceOver.clearSpokenPhraseLog();
					for (const action of step.actions) await perform(action);
					result.steps.push(matchStep(step, await settledPhrases()));
				}
			} catch (error) {
				result.error = error instanceof Error ? error.message : String(error);
			}
			results.push(result);
			writeFileSync(join(dir, logName(check)), renderLog(result));
		}
	} finally {
		await voiceOver.stop();
	}

	writeFileSync(join(dir, 'report.md'), renderReport(results, env));
	writeFileSync(
		join(dir, 'records.json'),
		`${JSON.stringify(draftRecords(results, env), null, '\t')}\n`
	);
	const matched = results.filter(checkMatched).length;
	console.log(
		`\n${matched} of ${results.length} stories matched every step. Wrote ${join(RESULTS, env.date)}/report.md.`
	);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
