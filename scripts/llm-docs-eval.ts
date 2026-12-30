/*
 * LLM-docs eval: can an agent that has only `dist/llms/` write working code
 * with this library?
 *
 *   npm run eval:llm-docs                       # Sonnet, 3 trials, docs and no-docs runs
 *   npm run eval:llm-docs -- --write            # also record the result in the docs and README
 *   npm run eval:llm-docs -- --reference        # grade the reference answers (no model; runs in CI)
 *   npm run release-pr -- next --eval           # run it on the release branch, score in the PR body
 *   npm run eval:llm-docs -- --model opus --tasks modal-confirm --trials 1 --context llms
 *
 * Each task in `scripts/llm-docs-eval/tasks/<id>/` has a `prompt.md`, a
 * `reference.tsx` (a known-good answer) and a `check.test.tsx`. The `claude`
 * CLI runs each task in a temp folder that holds only the docs (`llms`) or
 * nothing (`none`), with read-only tools. An answer passes when it
 * type-checks (`tsc`, strict), its task's jsdom tests pass with no console
 * output, and it uses no deprecated API (`@typescript-eslint/no-deprecated`).
 *
 * `--reference` grades each `reference.tsx`, which must pass, and each
 * `rejects/<check>-<name>.tsx`, a bad answer that the named check (`types`,
 * `tests` or `deprecated`) must fail. It also type-checks the
 * `check.test.tsx` files. It reuses `.tmp-llm-eval/reference/`.
 *
 * The answers, transcripts and `summary.json` stay in `.tmp-llm-eval/<run>/`.
 * The run needs a current `dist/` (`npm run build`, or pass `--build`).
 * Agent runs cost money. Run them by hand, or with `release-pr --eval`,
 * before a release; only `--reference` runs in CI.
 */
import { execFileSync, spawnSync } from 'child_process';
import {
	copyFileSync,
	cpSync,
	existsSync,
	mkdirSync,
	mkdtempSync,
	readFileSync,
	readdirSync,
	realpathSync,
	rmSync,
	symlinkSync,
	writeFileSync,
} from 'fs';
import { tmpdir } from 'os';
import { join, relative } from 'path';
import { fileURLToPath } from 'url';
import { ESLint } from 'eslint';
import tseslint from 'typescript-eslint';

import {
	attributeTscErrors,
	attributeVitestResults,
	contextText,
	extractTsx,
	formatRow,
	insertRows,
	parseArgs,
	pathsOutside,
	readmeLine,
	renderTemplate,
	replaceReadmeLine,
	summarize,
	passed,
	type Context,
	type TrialResult,
} from './llm-docs-eval-lib.ts';
import {
	runClaude,
	writeAuthSettings,
} from './llm-docs-eval/runner-claude-cli.ts';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const EVAL_DIR = join(ROOT, 'scripts/llm-docs-eval');
const TASKS_DIR = join(EVAL_DIR, 'tasks');
const SITE = 'https://opensource.salesforce.com/design-system-react/';
const PACKAGE = '@salesforce/design-system-react';
const AGENT_TIMEOUT_MS = 10 * 60 * 1000;

/** A check that a reject answer must fail (`tasks/<id>/rejects/<check>-<name>.tsx`) */
const CHECKS = ['types', 'tests', 'deprecated'] as const;
type Check = (typeof CHECKS)[number];

interface Job {
	task: string;
	context: TrialResult['context'];
	trial: number;
	/** The answer folder, relative to the run folder */
	dir: string;
	/** Reference mode: the answer file to grade (default `reference.tsx`) */
	source?: string;
	/** Reference mode: a reject answer, which must fail this check */
	expect?: Check;
}

const log = (message: string) => process.stderr.write(`${message}\n`);

async function pool<T>(
	items: T[],
	size: number,
	work: (item: T) => Promise<void>
): Promise<void> {
	const queue = [...items];
	await Promise.all(
		Array.from({ length: Math.min(size, queue.length) }, async () => {
			for (let item = queue.shift(); item; item = queue.shift()) {
				await work(item);
			}
		})
	);
}

function checkDist() {
	const needed = [
		'dist/llms/llms.txt',
		'dist/types/components/index.d.ts',
		'dist/es/components/index.js',
	];
	const missing = needed.filter((file) => !existsSync(join(ROOT, file)));
	if (missing.length) {
		throw new Error(
			`missing ${missing.join(', ')}. Run \`npm run build\` (or pass --build) first.`
		);
	}
}

/**
 * The run folder, with the package linked in as a consumer app has it. Agent
 * runs get a new folder each time. The reference run (`reuse`) clears and
 * reuses one folder, so CI and local runs do not pile up. `rmSync` removes the
 * package link and does not follow it.
 */
function makeRunDir(label: string, reuse: boolean): string {
	const stamp = new Date().toISOString().replace(/[:.]/g, '-');
	const runDir = join(
		ROOT,
		'.tmp-llm-eval',
		reuse ? label : `${stamp}-${label}`
	);
	if (reuse) rmSync(runDir, { recursive: true, force: true });
	mkdirSync(join(runDir, 'node_modules/@salesforce'), { recursive: true });
	symlinkSync(ROOT, join(runDir, 'node_modules', PACKAGE), 'dir');
	writeFileSync(
		join(runDir, 'tsconfig.json'),
		`${JSON.stringify(
			{
				compilerOptions: {
					strict: true,
					target: 'ES2022',
					lib: ['DOM', 'DOM.Iterable', 'ES2022'],
					module: 'ESNext',
					moduleResolution: 'bundler',
					jsx: 'react-jsx',
					types: [],
					skipLibCheck: true,
					noEmit: true,
				},
				include: ['**/Solution.tsx'],
				exclude: ['node_modules'],
			},
			null,
			'\t'
		)}\n`
	);
	return runDir;
}

/** Run the agent for one job, and write its answer into the run folder. */
async function answer(
	job: Job,
	runDir: string,
	agent: {
		model: string;
		maxBudgetUsd: number;
		systemTemplate: string;
		version: string;
		settingsFile: string | null;
	}
): Promise<TrialResult> {
	const result: TrialResult = {
		task: job.task,
		context: job.context,
		trial: job.trial,
		answered: false,
		types: false,
		tests: false,
		deprecated: false,
		costUsd: 0,
		turns: 0,
		model: null,
		notes: [],
	};
	const out = join(runDir, job.dir);
	mkdirSync(out, { recursive: true });
	const taskDir = join(TASKS_DIR, job.task);

	if (job.context === 'reference') {
		copyFileSync(
			job.source ?? join(taskDir, 'reference.tsx'),
			join(out, 'Solution.tsx')
		);
		result.answered = true;
		return result;
	}

	const context: Context = job.context;
	const workspace = realpathSync(mkdtempSync(join(tmpdir(), 'llm-docs-eval-')));
	try {
		mkdirSync(join(workspace, 'docs'));
		if (context === 'llms') {
			cpSync(join(ROOT, 'dist/llms'), join(workspace, 'docs'), {
				recursive: true,
			});
		}
		const run = await runClaude({
			systemPrompt: renderTemplate(agent.systemTemplate, {
				version: agent.version,
				context: contextText(context, SITE),
			}),
			prompt: readFileSync(join(taskDir, 'prompt.md'), 'utf8'),
			workspace,
			model: agent.model,
			maxBudgetUsd: agent.maxBudgetUsd,
			timeoutMs: AGENT_TIMEOUT_MS,
			settingsFile: agent.settingsFile,
		});
		writeFileSync(join(out, 'transcript.jsonl'), run.transcript);
		writeFileSync(join(out, 'reply.md'), run.reply);
		result.costUsd = run.costUsd;
		result.turns = run.turns;
		result.model = run.model;
		if (run.error) result.notes.push(run.error);
		const outside = pathsOutside(run.tools, workspace);
		if (outside.length) {
			result.notes.push(`left the workspace: ${outside.join('; ')}`);
		}
		const code = extractTsx(run.reply);
		if (!code) result.notes.push('no tsx block in the reply');
		if (code && !outside.length) {
			writeFileSync(join(out, 'Solution.tsx'), code);
			result.answered = true;
		}
	} finally {
		rmSync(workspace, { recursive: true, force: true });
	}
	return result;
}

function gradeTypes(runDir: string, results: Map<string, TrialResult>) {
	const tsc = spawnSync(
		join(ROOT, 'node_modules/.bin/tsc'),
		['-p', join(runDir, 'tsconfig.json'), '--pretty', 'false'],
		{ cwd: runDir, encoding: 'utf8' }
	);
	const errors = attributeTscErrors(`${tsc.stdout}`, runDir, [
		...results.keys(),
	]);
	const stray = errors.get('');
	if (stray || (tsc.status !== 0 && !errors.size)) {
		throw new Error(
			`tsc failed outside the answers:\n${(stray ?? [tsc.stdout, tsc.stderr]).join('\n')}`
		);
	}
	for (const [dir, result] of results) {
		const found = errors.get(dir);
		result.types = !found;
		if (found) result.notes.push(...found.map((error) => `tsc: ${error}`));
	}
}

function gradeTests(runDir: string, results: Map<string, TrialResult>) {
	for (const [dir, result] of results) {
		copyFileSync(
			join(TASKS_DIR, result.task, 'check.test.tsx'),
			join(runDir, dir, 'check.test.tsx')
		);
	}
	const reportFile = join(runDir, 'vitest.json');
	spawnSync(
		join(ROOT, 'node_modules/.bin/vitest'),
		[
			'run',
			'--config',
			join(EVAL_DIR, 'vitest.config.ts'),
			'--reporter=json',
			`--outputFile=${reportFile}`,
		],
		{
			cwd: ROOT,
			encoding: 'utf8',
			env: { ...process.env, LLM_EVAL_RUN_DIR: runDir },
		}
	);
	const report: unknown = existsSync(reportFile)
		? JSON.parse(readFileSync(reportFile, 'utf8'))
		: null;
	const failures = attributeVitestResults(report, runDir, [...results.keys()]);
	for (const [dir, result] of results) {
		const found = failures.get(dir) ?? [];
		result.tests = !found.length;
		result.notes.push(...found.map((failure) => `test: ${failure}`));
	}
}

/**
 * Reference mode: type-check each task's `check.test.tsx` against its
 * reference answer. The checks import `./Solution`, which exists only in the
 * run folder, so `npm run typecheck` cannot cover them.
 */
function typeCheckChecks(runDir: string, dirs: string[]) {
	const config = join(runDir, 'tsconfig.checks.json');
	writeFileSync(
		config,
		`${JSON.stringify(
			{
				extends: './tsconfig.json',
				compilerOptions: {
					types: ['vitest/globals', '@testing-library/jest-dom/vitest'],
				},
				include: dirs.map((dir) => join(dir, 'check.test.tsx')),
			},
			null,
			'\t'
		)}\n`
	);
	const tsc = spawnSync(
		join(ROOT, 'node_modules/.bin/tsc'),
		['-p', config, '--pretty', 'false'],
		{ cwd: runDir, encoding: 'utf8' }
	);
	if (tsc.status !== 0) {
		throw new Error(`tsc failed in the checks:\n${tsc.stdout}${tsc.stderr}`);
	}
}

/** Reference mode: the reject answers in `tasks/<task>/rejects/`. */
function rejectJobs(task: string): Job[] {
	const dir = join(TASKS_DIR, task, 'rejects');
	if (!existsSync(dir)) return [];
	return readdirSync(dir)
		.filter((file) => file.endsWith('.tsx'))
		.map((file) => {
			const expect = CHECKS.find((check) => file.startsWith(`${check}-`));
			if (!expect) {
				throw new Error(
					`${task}/rejects/${file}: name it <${CHECKS.join('|')}>-<name>.tsx`
				);
			}
			return {
				task,
				context: 'reference',
				trial: 1,
				dir: join('rejects', task, file.replace(/\.tsx$/, '')),
				source: join(dir, file),
				expect,
			};
		});
}

async function gradeDeprecated(
	runDir: string,
	results: Map<string, TrialResult>
) {
	const eslint = new ESLint({
		cwd: runDir,
		overrideConfigFile: true,
		// An answer cannot turn the check off with an `eslint-disable` comment.
		allowInlineConfig: false,
		overrideConfig: [
			{
				files: ['**/*.tsx'],
				languageOptions: {
					parser: tseslint.parser,
					parserOptions: {
						project: join(runDir, 'tsconfig.json'),
						tsconfigRootDir: runDir,
					},
				},
				plugins: { '@typescript-eslint': tseslint.plugin },
				rules: { '@typescript-eslint/no-deprecated': 'error' },
			},
		],
	});
	const reports = await eslint.lintFiles(
		[...results.keys()].map((dir) => join(runDir, dir, 'Solution.tsx'))
	);
	for (const report of reports) {
		const dir = relative(runDir, join(report.filePath, '..'));
		const result = results.get(dir);
		if (!result) continue;
		const messages = report.messages.filter(
			(message) => message.ruleId === '@typescript-eslint/no-deprecated'
		);
		result.deprecated = !messages.length;
		result.notes.push(
			...messages.map(
				(message) =>
					`deprecated: ${message.line}:${message.column} ${message.message}`
			)
		);
	}
}

function printTable(results: TrialResult[]) {
	const summaries = summarize(results);
	const tasks = [...new Set(results.map((result) => result.task))].sort();
	const width = Math.max(...tasks.map((task) => task.length), 'context'.length);
	const header = [
		'context'.padEnd(width),
		...summaries.map((s) => s.context.padStart(10)),
	];
	log(`\n${header.join('  ')}`);
	for (const task of tasks) {
		log(
			[
				task.padEnd(width),
				...summaries.map((s) => (s.byTask[task] ?? '-').padStart(10)),
			].join('  ')
		);
	}
	log(
		[
			'total'.padEnd(width),
			...summaries.map((s) => `${s.passed}/${s.runs}`.padStart(10)),
		].join('  ')
	);
	for (const summary of summaries) {
		log(
			`${summary.context}: types ${summary.types}/${summary.runs}, tests ${summary.tests}/${summary.runs}, deprecated ${summary.deprecated}/${summary.runs}, $${summary.costUsd.toFixed(2)}`
		);
	}
	return summaries;
}

async function main() {
	const options = parseArgs(process.argv.slice(2));
	const pkg: { version: string } = JSON.parse(
		readFileSync(join(ROOT, 'package.json'), 'utf8')
	);
	if (options.build) {
		execFileSync('npm', ['run', 'build'], { cwd: ROOT, stdio: 'inherit' });
	}
	checkDist();

	const allTasks = readdirSync(TASKS_DIR).filter((name) =>
		existsSync(join(TASKS_DIR, name, 'prompt.md'))
	);
	const unknown = (options.tasks ?? []).filter(
		(task) => !allTasks.includes(task)
	);
	if (unknown.length) {
		throw new Error(
			`unknown task ${unknown.join(', ')}; tasks: ${allTasks.join(', ')}`
		);
	}
	const tasks = options.tasks ?? allTasks;

	const label = options.reference
		? 'reference'
		: options.model.replace(/[^\w.-]+/g, '-');
	const runDir = makeRunDir(label, options.reference);
	log(`Run folder: ${relative(ROOT, runDir)}`);

	const jobs: Job[] = options.reference
		? tasks.flatMap((task): Job[] => [
				{
					task,
					context: 'reference',
					trial: 1,
					dir: join('reference', task, '1'),
				},
				...rejectJobs(task),
			])
		: options.contexts.flatMap((context) =>
				tasks.flatMap((task) =>
					Array.from({ length: options.trials }, (_, index) => ({
						task,
						context,
						trial: index + 1,
						dir: join(context, task, String(index + 1)),
					}))
				)
			);

	const systemTemplate = readFileSync(
		join(EVAL_DIR, 'system-prompt.md'),
		'utf8'
	);
	const byDir = new Map<string, TrialResult>();
	let done = 0;
	const auth = options.reference
		? { file: null, remove: () => {} }
		: writeAuthSettings();
	try {
		await pool(
			jobs,
			options.reference ? jobs.length : options.concurrency,
			async (job) => {
				const result = await answer(job, runDir, {
					model: options.model,
					maxBudgetUsd: options.maxBudgetUsd,
					systemTemplate,
					version: pkg.version,
					settingsFile: auth.file,
				});
				byDir.set(job.dir, result);
				done += 1;
				if (!options.reference) {
					log(
						`[${done}/${jobs.length}] ${job.dir}: ${result.answered ? 'answered' : 'no answer'} ($${result.costUsd.toFixed(2)}, ${result.turns} turns)${result.notes.length ? ` – ${result.notes[0]}` : ''}`
					);
				}
			}
		);
	} finally {
		auth.remove();
	}

	const answered = new Map([...byDir].filter(([, result]) => result.answered));
	if (answered.size) {
		log('Grading: tsc, tests, deprecated APIs…');
		gradeTypes(runDir, answered);
		gradeTests(runDir, answered);
		await gradeDeprecated(runDir, answered);
	}

	// Rejects show that the checks fail bad answers; they are not in the scores.
	const rejects = jobs.flatMap((job) => {
		const result = byDir.get(job.dir);
		return job.expect && result ? [{ job, expect: job.expect, result }] : [];
	});
	const results = jobs.flatMap((job) => {
		const result = byDir.get(job.dir);
		return !job.expect && result ? [result] : [];
	});
	if (options.reference) {
		typeCheckChecks(
			runDir,
			jobs.filter((job) => !job.expect).map((job) => job.dir)
		);
	}

	results.sort((a, b) =>
		`${a.context}/${a.task}/${a.trial}`.localeCompare(
			`${b.context}/${b.task}/${b.trial}`
		)
	);
	for (const result of results.filter((r) => !passed(r))) {
		log(`\nFAIL ${result.context}/${result.task}/${result.trial}`);
		for (const note of result.notes) log(`  ${note.split('\n')[0]}`);
	}
	const summaries = printTable(results);
	const models = [...new Set(results.map((r) => r.model).filter(Boolean))];
	const meta = {
		version: pkg.version,
		date: new Date().toISOString().slice(0, 10),
		model: options.reference ? 'reference' : models.join(', ') || options.model,
	};
	const rejectResults = rejects.map(({ job, expect, result }) => ({
		dir: job.dir,
		expect,
		...result,
	}));
	const summaryJson = `${JSON.stringify({ ...meta, options, summaries, results, rejects: rejectResults }, null, '\t')}\n`;
	writeFileSync(join(runDir, 'summary.json'), summaryJson);
	if (options.json) writeFileSync(options.json, summaryJson);
	log(`\nResults: ${relative(ROOT, join(runDir, 'summary.json'))}`);

	if (options.write) {
		const withDocs = summaries.find((s) => s.context === 'llms');
		if (!withDocs) throw new Error('--write needs a run with --context llms');
		const docPath = join(ROOT, 'docs/llm-docs-eval.md');
		const readmePath = join(ROOT, 'README.md');
		writeFileSync(
			docPath,
			insertRows(
				readFileSync(docPath, 'utf8'),
				summaries.map((summary) => formatRow(summary, meta))
			)
		);
		writeFileSync(
			readmePath,
			replaceReadmeLine(
				readFileSync(readmePath, 'utf8'),
				readmeLine(
					withDocs,
					summaries.find((s) => s.context === 'none'),
					meta
				)
			)
		);
		log('Updated docs/llm-docs-eval.md and README.md.');
	}

	if (options.reference) {
		const failed = results.filter((result) => !passed(result));
		if (failed.length) {
			log(
				`\n${failed.length} reference answer(s) failed: a task or its check is broken.`
			);
			process.exitCode = 1;
		} else {
			log(`\nAll ${results.length} reference answers pass.`);
		}
		const missed = rejects.filter(({ expect, result }) => result[expect]);
		for (const { job, expect } of missed) {
			log(`MISSED ${job.dir}: the ${expect} check passed a bad answer.`);
		}
		if (missed.length) {
			process.exitCode = 1;
		} else if (rejects.length) {
			log(
				`All ${rejects.length} reject answers fail their check (${rejects
					.map(({ job, expect }) => `${job.task}: ${expect}`)
					.join(', ')}).`
			);
		}
	}
}

main().catch((error: unknown) => {
	log(
		`llm-docs-eval: ${error instanceof Error ? error.message : String(error)}`
	);
	process.exitCode = 1;
});
