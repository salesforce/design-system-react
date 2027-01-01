/*
 * Pure helpers for the LLM-docs eval (`scripts/llm-docs-eval.ts`): argument
 * parsing, answer extraction, the tool-call audit, grading output parsers,
 * the score, and the Markdown that `--write` puts in `docs/llm-docs-eval.md`
 * and `README.md`. Tested in `scripts/__tests__/llm-docs-eval.test.mjs`.
 */
import { isAbsolute, relative, resolve, sep } from 'path';

export const CONTEXTS = ['llms', 'none'] as const;
export type Context = (typeof CONTEXTS)[number];

export interface Options {
	/** Passed to `claude --model`; an alias (`sonnet`, `opus`) or a model id */
	model: string;
	trials: number;
	/** Task ids to run; all tasks when `null` */
	tasks: string[] | null;
	contexts: Context[];
	/** Test the eval itself, with no model: grade the reference and reject answers */
	selfTest: boolean;
	/** Add the result to `docs/llm-docs-eval.md` and `README.md` */
	write: boolean;
	/** Run `npm run build` first */
	build: boolean;
	concurrency: number;
	/** Passed to `claude --max-budget-usd`, for each agent run */
	maxBudgetUsd: number;
	/** Also write `summary.json` to this path (`release-pr --eval` reads it) */
	json: string | null;
}

export const DEFAULT_OPTIONS: Options = {
	model: 'sonnet',
	trials: 3,
	tasks: null,
	contexts: ['llms', 'none'],
	selfTest: false,
	write: false,
	build: false,
	concurrency: 3,
	maxBudgetUsd: 1,
	json: null,
};

const isContext = (value: string): value is Context =>
	CONTEXTS.some((context) => context === value);

const positiveNumber = (flag: string, value: string | undefined): number => {
	const number = Number(value);
	if (!value || !Number.isFinite(number) || number <= 0) {
		throw new Error(`${flag} needs a positive number, got "${value ?? ''}"`);
	}
	return number;
};

export function parseArgs(argv: string[]): Options {
	const options: Options = { ...DEFAULT_OPTIONS };
	for (let index = 0; index < argv.length; index += 1) {
		const flag = argv[index];
		const value = () => {
			index += 1;
			return argv[index];
		};
		switch (flag) {
			case '--model': {
				const model = value();
				if (!model) throw new Error('--model needs a value');
				options.model = model;
				break;
			}
			case '--trials':
				options.trials = Math.floor(positiveNumber(flag, value()));
				break;
			case '--concurrency':
				options.concurrency = Math.floor(positiveNumber(flag, value()));
				break;
			case '--max-budget-usd':
				options.maxBudgetUsd = positiveNumber(flag, value());
				break;
			case '--tasks':
				options.tasks = (value() ?? '').split(',').filter(Boolean);
				break;
			case '--context': {
				const contexts = (value() ?? '').split(',').filter(Boolean);
				const unknown = contexts.filter((context) => !isContext(context));
				if (!contexts.length || unknown.length) {
					throw new Error(
						`--context takes ${CONTEXTS.join(', ')} (comma-separated), got "${contexts.join(',')}"`
					);
				}
				options.contexts = contexts.filter(isContext);
				break;
			}
			case '--json': {
				const file = value();
				if (!file) throw new Error('--json needs a file path');
				options.json = file;
				break;
			}
			case '--self-test':
				options.selfTest = true;
				break;
			case '--write':
				options.write = true;
				break;
			case '--build':
				options.build = true;
				break;
			default:
				throw new Error(`unknown argument "${flag}"`);
		}
	}
	if (options.selfTest && options.write) {
		throw new Error(
			'--write records an agent run; it does not take --self-test'
		);
	}
	return options;
}

/**
 * The code of the answer: the last fenced block marked `tsx` (or `ts`,
 * `typescript`, `jsx`). `null` when the reply has none.
 */
export function extractTsx(text: string): string | null {
	const blocks = [
		...text.matchAll(/```(?:tsx|ts|typescript|jsx)[^\n]*\n([\s\S]*?)```/g),
	];
	const code = blocks.at(-1)?.[1];
	return code?.trim() ? `${code.trim()}\n` : null;
}

/** The context paragraph of the system prompt. */
export function contextText(context: Context, site: string): string {
	return context === 'llms'
		? [
				'The library docs are in the folder `./docs`. Start with `./docs/llms.txt`; it links the other files.',
				`A link to \`${site}<path>\` is the local file \`./docs/<path>\`. You cannot open web pages.`,
				'Read the docs before you write code. They match this version: when they and your memory of the library disagree, the docs are right.',
			].join(' ')
		: 'You have no documentation for the library. Use what you know about it.';
}

export function renderTemplate(
	template: string,
	values: Record<string, string>
): string {
	return template.replace(/\{\{(\w+)\}\}/g, (match, key: string) => {
		const value = values[key];
		if (value === undefined) throw new Error(`no value for ${match}`);
		return value;
	});
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
	typeof value === 'object' && value !== null;

/** The events of `claude -p --output-format stream-json` (one JSON per line). */
export function parseStreamJson(stdout: string): Record<string, unknown>[] {
	const events: Record<string, unknown>[] = [];
	for (const line of stdout.split('\n')) {
		if (!line.trim()) continue;
		try {
			const event: unknown = JSON.parse(line);
			if (isRecord(event)) events.push(event);
		} catch {
			// Not an event (a stray log line); the result check reports a missing result.
		}
	}
	return events;
}

export interface ToolUse {
	name: string;
	input: Record<string, unknown>;
	/** The CLI refused the call: its `tool_result` is an error, so it read nothing */
	denied: boolean;
}

/**
 * Each `tool_use` block in the assistant messages of a stream, and whether
 * its `tool_result` (in a later user message) is an error.
 */
export function toolUses(events: Record<string, unknown>[]): ToolUse[] {
	const uses: (ToolUse & { id: unknown })[] = [];
	const errors = new Set<unknown>();
	for (const event of events) {
		if (!isRecord(event.message)) continue;
		const { content } = event.message;
		if (!Array.isArray(content)) continue;
		for (const block of content) {
			if (!isRecord(block)) continue;
			if (
				event.type === 'assistant' &&
				block.type === 'tool_use' &&
				typeof block.name === 'string' &&
				isRecord(block.input)
			) {
				uses.push({
					id: block.id,
					name: block.name,
					input: block.input,
					denied: false,
				});
			} else if (
				event.type === 'user' &&
				block.type === 'tool_result' &&
				block.is_error === true
			) {
				errors.add(block.tool_use_id);
			}
		}
	}
	return uses.map(({ id, ...use }) => ({
		...use,
		denied: id !== undefined && errors.has(id),
	}));
}

const inside = (dir: string, path: string) => {
	const rel = relative(dir, path);
	return (
		rel === '' ||
		(!rel.startsWith(`..${sep}`) && rel !== '..' && !isAbsolute(rel))
	);
};

/**
 * Tool calls that name a path outside the agent's workspace, or use a tool
 * the eval does not allow. The CLI's `--restricted` mode should refuse them.
 * A `leaked` call ran, so the run could see more than the docs and its answer
 * does not count. A `denied` call was refused (its result is an error), so
 * it read nothing; the run only notes it.
 */
export function pathsOutside(
	uses: ToolUse[],
	workspace: string
): { leaked: string[]; denied: string[] } {
	const leaked: string[] = [];
	const denied: string[] = [];
	for (const { name, input, denied: refused } of uses) {
		const found: string[] = [];
		for (const key of ['file_path', 'path', 'notebook_path']) {
			const value = input[key];
			if (typeof value !== 'string' || !value) continue;
			if (!inside(workspace, resolve(workspace, value))) {
				found.push(`${name} ${value}`);
			}
		}
		if (!['Read', 'Glob', 'Grep'].includes(name)) {
			found.push(`${name} (a tool the eval does not allow)`);
		}
		(refused ? denied : leaked).push(...found);
	}
	return { leaked, denied };
}

/**
 * `tsc --pretty false` errors, grouped by the answer folder (relative to the
 * run folder) of the file they are in. Errors outside an answer folder (in
 * the package's declarations, say) are grouped under `""`.
 */
export function attributeTscErrors(
	output: string,
	runDir: string,
	answerDirs: string[]
): Map<string, string[]> {
	const errors = new Map<string, string[]>();
	for (const line of output.split('\n')) {
		const match = /^(.+?)\(\d+,\d+\): error /.exec(line);
		if (!match) continue;
		const file = relative(runDir, resolve(runDir, match[1]));
		const dir =
			answerDirs.find((answer) => file.startsWith(`${answer}${sep}`)) ?? '';
		errors.set(dir, [...(errors.get(dir) ?? []), line.trim()]);
	}
	return errors;
}

const ANSI = new RegExp(`${String.fromCharCode(27)}\\[[0-9;]*m`, 'g');
const firstLine = (text: string) => text.replace(ANSI, '').split('\n')[0];

/**
 * Failed tests from Vitest's JSON reporter, grouped by answer folder. An
 * answer folder that is missing from the report (its check did not run) is
 * reported as a failure, so a crash never counts as a pass.
 */
export function attributeVitestResults(
	report: unknown,
	runDir: string,
	answerDirs: string[]
): Map<string, string[]> {
	const failures = new Map<string, string[]>(
		answerDirs.map((dir) => [dir, ['the check did not run']])
	);
	const files =
		isRecord(report) && Array.isArray(report.testResults)
			? report.testResults
			: [];
	for (const file of files) {
		if (!isRecord(file) || typeof file.name !== 'string') continue;
		const dir = relative(runDir, resolve(runDir, file.name, '..'));
		if (!failures.has(dir)) continue;
		const messages: string[] = [];
		const tests = Array.isArray(file.assertionResults)
			? file.assertionResults
			: [];
		for (const test of tests) {
			if (!isRecord(test) || test.status === 'passed') continue;
			const detail = Array.isArray(test.failureMessages)
				? firstLine(String(test.failureMessages[0] ?? ''))
				: '';
			messages.push(`${String(test.title)}: ${detail}`.trim());
		}
		if (file.status !== 'passed' && !messages.length) {
			messages.push(firstLine(String(file.message ?? 'the test file failed')));
		}
		if (!tests.length && !messages.length) messages.push('no tests ran');
		failures.set(dir, messages);
	}
	return failures;
}

export interface TrialResult {
	task: string;
	context: Context | 'reference';
	trial: number;
	/** The run gave a `tsx` block, and used only the allowed tools and files */
	answered: boolean;
	types: boolean;
	tests: boolean;
	deprecated: boolean;
	costUsd: number;
	turns: number;
	/** The model the CLI reports (`system` init event), when known */
	model: string | null;
	notes: string[];
}

export const passed = (result: TrialResult): boolean =>
	result.answered && result.types && result.tests && result.deprecated;

/** A check that a reject answer must fail */
export type Check = 'types' | 'tests' | 'deprecated';

/** The prefix of a check's notes in `TrialResult.notes` */
const NOTE_PREFIX: Record<Check, string> = {
	types: 'tsc: ',
	tests: 'test: ',
	deprecated: 'deprecated: ',
};

/** The reason a reject must fail with: its `// expect: <text>` comment. */
export function expectedReason(source: string): string | null {
	return source.match(/^\/\/ expect: (.+)$/m)?.[1]?.trim() || null;
}

/**
 * Why a reject answer does not prove its check works, or null when it does.
 * The check must fail it, with a note that contains the expected reason, so
 * a reject that fails for another reason (a typo, say) is not counted.
 */
export function rejectProblem(
	check: Check,
	reason: string,
	result: TrialResult
): string | null {
	if (result[check]) return `the ${check} check passed a bad answer`;
	const notes = result.notes.filter((note) =>
		note.startsWith(NOTE_PREFIX[check])
	);
	if (notes.some((note) => note.includes(reason))) return null;
	return `the ${check} check failed it, but no note contains "${reason}": ${notes.map((note) => note.split('\n')[0]).join(' | ')}`;
}

export interface Summary {
	context: TrialResult['context'];
	runs: number;
	passed: number;
	types: number;
	tests: number;
	deprecated: number;
	costUsd: number;
	/** Passes for each task, `passed/runs` */
	byTask: Record<string, string>;
}

export function summarize(results: TrialResult[]): Summary[] {
	const contexts = [...new Set(results.map((result) => result.context))];
	return contexts.map((context) => {
		const runs = results.filter((result) => result.context === context);
		const count = (check: (result: TrialResult) => boolean) =>
			runs.filter(check).length;
		const byTask: Record<string, string> = {};
		for (const task of [...new Set(runs.map((result) => result.task))].sort()) {
			const taskRuns = runs.filter((result) => result.task === task);
			byTask[task] = `${taskRuns.filter(passed).length}/${taskRuns.length}`;
		}
		return {
			context,
			runs: runs.length,
			passed: count(passed),
			types: count((result) => result.answered && result.types),
			tests: count((result) => result.answered && result.tests),
			deprecated: count((result) => result.answered && result.deprecated),
			costUsd: runs.reduce((total, result) => total + result.costUsd, 0),
			byTask,
		};
	});
}

export interface RunMeta {
	version: string;
	/** `YYYY-MM-DD` */
	date: string;
	model: string;
}

const CONTEXT_LABELS: Record<TrialResult['context'], string> = {
	llms: '`dist/llms/`',
	none: 'none',
	reference: 'reference answers',
};

/** One row of the results table in `docs/llm-docs-eval.md`. */
export function formatRow(summary: Summary, meta: RunMeta): string {
	const of = (count: number) => `${count}/${summary.runs}`;
	return `| ${meta.version} | ${meta.date} | ${meta.model} | ${CONTEXT_LABELS[summary.context]} | **${of(summary.passed)}** | ${of(summary.types)} | ${of(summary.tests)} | ${of(summary.deprecated)} | $${summary.costUsd.toFixed(2)} |`;
}

const between = (
	text: string,
	name: string
): { start: number; end: number } => {
	const open = `<!-- ${name}:start -->`;
	const close = `<!-- ${name}:end -->`;
	const start = text.indexOf(open);
	const end = text.indexOf(close);
	if (start === -1 || end === -1 || end < start) {
		throw new Error(`no "${open}" … "${close}" markers`);
	}
	return { start: start + open.length, end };
};

/**
 * Add rows to the top of the results table between the `results` markers,
 * so the newest run comes first. The table header stays in place.
 */
export function insertRows(doc: string, rows: string[]): string {
	const { start, end } = between(doc, 'results');
	const lines = doc.slice(start, end).split('\n');
	const separator = lines.findIndex((line) => /^\|\s*-/.test(line));
	if (separator === -1) {
		throw new Error('no table header between the results markers');
	}
	lines.splice(separator + 1, 0, ...rows);
	return doc.slice(0, start) + lines.join('\n') + doc.slice(end);
}

/** The README sentence with the latest score. */
export function readmeLine(
	withDocs: Summary,
	withoutDocs: Summary | undefined,
	meta: RunMeta
): string {
	const baseline = withoutDocs
		? `, and ${withoutDocs.passed} of ${withoutDocs.runs} without them`
		: '';
	return `- **Tested with an agent**: before each release, an agent (${meta.model}) gets five app tasks and only these files. Its code passed \`tsc\`, the task's tests and the deprecated-API check in ${withDocs.passed} of ${withDocs.runs} runs with the docs${baseline} (${meta.version}, ${meta.date}). See [the LLM-docs eval](docs/llm-docs-eval.md).`;
}

/** Replace the text between the `llm-docs-eval` markers in the README. */
export function replaceReadmeLine(readme: string, line: string): string {
	const { start, end } = between(readme, 'llm-docs-eval');
	return `${readme.slice(0, start)}\n${line}\n${readme.slice(end)}`;
}
