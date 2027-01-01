import { join } from 'path';
import { describe, expect, it } from 'vitest';
import {
	DEFAULT_OPTIONS,
	attributeTscErrors,
	attributeVitestResults,
	expectedReason,
	extractTsx,
	formatRow,
	insertRows,
	parseArgs,
	parseStreamJson,
	pathsOutside,
	readmeLine,
	rejectProblem,
	renderTemplate,
	replaceReadmeLine,
	summarize,
	toolUses,
} from '../llm-docs-eval-lib.ts';
import { childEnv } from '../llm-docs-eval/runner-claude-cli.ts';

const RUN = '/repo/.tmp-llm-eval/run';

const result = (overrides) => ({
	task: 'modal-confirm',
	context: 'llms',
	trial: 1,
	answered: true,
	types: true,
	tests: true,
	deprecated: true,
	costUsd: 0.1,
	turns: 4,
	model: 'claude-sonnet-5-5',
	notes: [],
	...overrides,
});

describe('parseArgs', () => {
	it('defaults to Sonnet, 3 trials, docs and no-docs runs', () => {
		expect(parseArgs([])).toEqual(DEFAULT_OPTIONS);
		expect(DEFAULT_OPTIONS).toMatchObject({
			model: 'sonnet',
			trials: 3,
			contexts: ['llms', 'none'],
		});
	});

	it('reads each flag', () => {
		expect(
			parseArgs([
				'--model',
				'opus',
				'--trials',
				'1',
				'--tasks',
				'modal-confirm,table-sort',
				'--context',
				'llms',
				'--write',
				'--build',
				'--max-budget-usd',
				'0.5',
				'--concurrency',
				'2',
				'--json',
				'/tmp/summary.json',
			])
		).toEqual({
			...DEFAULT_OPTIONS,
			model: 'opus',
			trials: 1,
			tasks: ['modal-confirm', 'table-sort'],
			contexts: ['llms'],
			write: true,
			build: true,
			maxBudgetUsd: 0.5,
			concurrency: 2,
			json: '/tmp/summary.json',
		});
	});

	it('refuses unknown flags, bad numbers and unknown contexts', () => {
		expect(() => parseArgs(['--trails', '3'])).toThrow('unknown argument');
		expect(() => parseArgs(['--trials', '0'])).toThrow('positive number');
		expect(() => parseArgs(['--trials'])).toThrow('positive number');
		expect(() => parseArgs(['--context', 'llms,full'])).toThrow('--context');
	});

	it('does not record a self-test run', () => {
		expect(() => parseArgs(['--self-test', '--write'])).toThrow('--write');
	});
});

describe('extractTsx', () => {
	it('takes the last tsx block', () => {
		const reply = [
			'First try:',
			'```tsx',
			'export default 1;',
			'```',
			'Fixed:',
			'```tsx',
			'export default function Solution() {}',
			'```',
		].join('\n');
		expect(extractTsx(reply)).toBe('export default function Solution() {}\n');
	});

	it('takes ts and typescript blocks, and ignores others', () => {
		expect(extractTsx('```typescript\nconst a = 1;\n```')).toBe(
			'const a = 1;\n'
		);
		expect(extractTsx('```bash\nnpm i\n```')).toBeNull();
		expect(extractTsx('No code.')).toBeNull();
		expect(extractTsx('```tsx\n\n```')).toBeNull();
	});
});

describe('renderTemplate', () => {
	it('fills each placeholder', () => {
		expect(
			renderTemplate('v{{version}}: {{context}}', {
				version: '11',
				context: 'docs',
			})
		).toBe('v11: docs');
	});

	it('refuses a placeholder with no value', () => {
		expect(() => renderTemplate('{{missing}}', {})).toThrow('{{missing}}');
	});
});

describe('the tool-call audit', () => {
	const stream = [
		JSON.stringify({
			type: 'system',
			subtype: 'init',
			model: 'claude-sonnet-5-5',
		}),
		'not json',
		JSON.stringify({
			type: 'assistant',
			message: {
				content: [
					{ type: 'text', text: 'Reading the docs.' },
					{
						type: 'tool_use',
						name: 'Read',
						input: { file_path: '/ws/docs/llms.txt' },
					},
					{
						type: 'tool_use',
						name: 'Glob',
						input: { pattern: '**/*.md', path: 'docs' },
					},
				],
			},
		}),
		JSON.stringify({
			type: 'assistant',
			message: {
				content: [
					{
						type: 'tool_use',
						id: 'leak',
						name: 'Read',
						input: { file_path: '/repo/AGENTS.md' },
					},
					{ type: 'tool_use', name: 'Grep', input: { path: '../repo' } },
					{ type: 'tool_use', name: 'Bash', input: { command: 'ls' } },
					{
						type: 'tool_use',
						id: 'refused',
						name: 'Read',
						input: { file_path: '/dev/null' },
					},
				],
			},
		}),
		JSON.stringify({
			type: 'user',
			message: {
				content: [
					{ type: 'tool_result', tool_use_id: 'leak', content: '# Agent' },
					{
						type: 'tool_result',
						tool_use_id: 'refused',
						is_error: true,
						content: '/dev/null is outside the working directory.',
					},
				],
			},
		}),
	].join('\n');

	it('lists the tool calls in the stream', () => {
		const events = parseStreamJson(stream);
		expect(events).toHaveLength(4);
		expect(toolUses(events).map((use) => [use.name, use.denied])).toEqual([
			['Read', false],
			['Glob', false],
			['Read', false],
			['Grep', false],
			['Bash', false],
			['Read', true],
		]);
	});

	it('flags paths outside the workspace and tools the eval does not allow', () => {
		expect(pathsOutside(toolUses(parseStreamJson(stream)), '/ws')).toEqual({
			leaked: [
				'Read /repo/AGENTS.md',
				'Grep ../repo',
				'Bash (a tool the eval does not allow)',
			],
			// The CLI refused this call, so the run read nothing outside.
			denied: ['Read /dev/null'],
		});
	});
});

describe('attributeTscErrors', () => {
	it('groups errors by answer folder', () => {
		const output = [
			'llms/modal-confirm/1/Solution.tsx(3,5): error TS2322: Type is not assignable.',
			'  More detail.',
			'llms/modal-confirm/1/Solution.tsx(9,1): error TS2304: Cannot find name.',
			'none/table-sort/2/Solution.tsx(1,10): error TS2305: No exported member.',
		].join('\n');
		const errors = attributeTscErrors(output, RUN, [
			join('llms', 'modal-confirm', '1'),
			join('none', 'table-sort', '2'),
			join('llms', 'table-sort', '1'),
		]);
		expect(errors.get(join('llms', 'modal-confirm', '1'))).toHaveLength(2);
		expect(errors.get(join('none', 'table-sort', '2'))).toHaveLength(1);
		expect(errors.has(join('llms', 'table-sort', '1'))).toBe(false);
	});

	it('puts errors outside the answers under ""', () => {
		const errors = attributeTscErrors(
			'node_modules/x/index.d.ts(1,1): error TS1005: oops',
			RUN,
			['llms/a/1']
		);
		expect(errors.get('')).toHaveLength(1);
	});
});

describe('attributeVitestResults', () => {
	const dirs = ['llms/a/1', 'llms/b/1', 'llms/c/1'];
	const report = {
		testResults: [
			{
				name: `${RUN}/llms/a/1/check.test.tsx`,
				status: 'passed',
				assertionResults: [
					{ title: 'works', status: 'passed', failureMessages: [] },
				],
			},
			{
				name: `${RUN}/llms/b/1/check.test.tsx`,
				status: 'failed',
				assertionResults: [
					{
						title: 'closes',
						status: 'failed',
						failureMessages: [
							'\u001b[2mexpect(\u001b[22melement).toBeInTheDocument()\nstack',
						],
					},
				],
			},
		],
	};

	it('reports each failed test, without color codes', () => {
		const failures = attributeVitestResults(report, RUN, dirs);
		expect(failures.get('llms/a/1')).toEqual([]);
		expect(failures.get('llms/b/1')).toEqual([
			'closes: expect(element).toBeInTheDocument()',
		]);
	});

	it('fails an answer whose check did not run', () => {
		expect(attributeVitestResults(report, RUN, dirs).get('llms/c/1')).toEqual([
			'the check did not run',
		]);
		expect(attributeVitestResults(null, RUN, dirs).get('llms/a/1')).toEqual([
			'the check did not run',
		]);
	});

	it('fails a test file that did not load', () => {
		const failures = attributeVitestResults(
			{
				testResults: [
					{
						name: `${RUN}/llms/a/1/check.test.tsx`,
						status: 'failed',
						message: 'Failed to resolve import "./Solution"\nmore',
						assertionResults: [],
					},
				],
			},
			RUN,
			dirs
		);
		expect(failures.get('llms/a/1')).toEqual([
			'Failed to resolve import "./Solution"',
		]);
	});
});

describe('summarize', () => {
	it('counts passes and each check for each context', () => {
		const [llms, none] = summarize([
			result({}),
			result({ trial: 2, tests: false }),
			result({ task: 'table-sort' }),
			result({
				context: 'none',
				answered: false,
				types: false,
				tests: false,
				deprecated: false,
			}),
		]);
		expect(llms).toMatchObject({
			context: 'llms',
			runs: 3,
			passed: 2,
			types: 3,
			tests: 2,
			deprecated: 3,
			byTask: { 'modal-confirm': '1/2', 'table-sort': '1/1' },
		});
		expect(llms.costUsd).toBeCloseTo(0.3);
		expect(none).toMatchObject({
			context: 'none',
			runs: 1,
			passed: 0,
			types: 0,
		});
	});

	it('does not count the checks of a run that gave no answer', () => {
		const [summary] = summarize([result({ answered: false })]);
		expect(summary).toMatchObject({
			passed: 0,
			types: 0,
			tests: 0,
			deprecated: 0,
		});
	});
});

describe('the recorded result', () => {
	const meta = {
		version: '11.0.0-rc.5',
		date: '2027-01-02',
		model: 'claude-sonnet-5-5',
	};
	const [withDocs, withoutDocs] = summarize([
		result({}),
		result({ trial: 2, deprecated: false }),
		result({ context: 'none', tests: false }),
		result({ context: 'none', trial: 2 }),
	]);

	it('formats a table row', () => {
		expect(formatRow(withDocs, meta)).toBe(
			'| 11.0.0-rc.5 | 2027-01-02 | claude-sonnet-5-5 | `dist/llms/` | **1/2** | 2/2 | 2/2 | 1/2 | $0.20 |'
		);
	});

	it('adds rows under the table header, newest first', () => {
		const doc = [
			'# Eval',
			'<!-- results:start -->',
			'| Version | Date |',
			'| --- | --- |',
			'| old | row |',
			'<!-- results:end -->',
			'',
		].join('\n');
		expect(insertRows(doc, ['| new | a |', '| new | b |'])).toBe(
			[
				'# Eval',
				'<!-- results:start -->',
				'| Version | Date |',
				'| --- | --- |',
				'| new | a |',
				'| new | b |',
				'| old | row |',
				'<!-- results:end -->',
				'',
			].join('\n')
		);
	});

	it('refuses a doc with no markers or no table', () => {
		expect(() => insertRows('# Eval', [])).toThrow('markers');
		expect(() =>
			insertRows('<!-- results:start -->\n<!-- results:end -->', [])
		).toThrow('table header');
	});

	it('replaces the README line', () => {
		const line = readmeLine(withDocs, withoutDocs, meta);
		expect(line).toContain(
			'in 1 of 2 runs with the docs, and 1 of 2 without them'
		);
		expect(line).toContain('(11.0.0-rc.5, 2027-01-02)');
		expect(readmeLine(withDocs, undefined, meta)).not.toContain('without them');
		const readme =
			'Intro\n<!-- llm-docs-eval:start -->\nold line\n<!-- llm-docs-eval:end -->\nEnd\n';
		expect(replaceReadmeLine(readme, line)).toBe(
			`Intro\n<!-- llm-docs-eval:start -->\n${line}\n<!-- llm-docs-eval:end -->\nEnd\n`
		);
	});
});

describe('childEnv', () => {
	it('drops the parent session, and keeps the provider settings', () => {
		expect(
			childEnv({
				PATH: '/bin',
				CLAUDECODE: '1',
				CLAUDE_CODE_ENTRYPOINT: 'cli',
				CLAUDE_CODE_SESSION_ID: 'abc',
				CLAUDE_CODE_USE_BEDROCK: '1',
				ANTHROPIC_BEDROCK_BASE_URL: 'https://gateway',
			})
		).toEqual({
			PATH: '/bin',
			CLAUDE_CODE_USE_BEDROCK: '1',
			ANTHROPIC_BEDROCK_BASE_URL: 'https://gateway',
		});
	});
});

describe('expectedReason', () => {
	it('reads the `// expect:` line', () => {
		expect(
			expectedReason(
				"// Reject: bad.\n// expect: Type 'A' is not\nexport {};\n"
			)
		).toBe("Type 'A' is not");
	});

	it('is null with no line', () => {
		expect(expectedReason('// Reject: bad.\nexport {};\n')).toBeNull();
	});
});

describe('rejectProblem', () => {
	const result = (overrides) => ({
		task: 'menu',
		context: 'reference',
		trial: 1,
		answered: true,
		types: true,
		tests: true,
		deprecated: true,
		costUsd: 0,
		turns: 0,
		model: null,
		notes: [],
		...overrides,
	});

	it('accepts a failure with the expected reason', () => {
		expect(
			rejectProblem(
				'tests',
				'console.error: chose',
				result({
					tests: false,
					notes: [
						'test: picks: Error: Unexpected console output: console.error: chose edit',
					],
				})
			)
		).toBeNull();
	});

	it('rejects a check that passed', () => {
		expect(rejectProblem('types', 'TS2322', result())).toBe(
			'the types check passed a bad answer'
		);
	});

	it('rejects a failure for another reason', () => {
		expect(
			rejectProblem(
				'types',
				"not assignable to type 'ComboboxOption[]'",
				result({
					types: false,
					notes: ['tsc: Solution.tsx(3,1): error TS1005: ";" expected.'],
				})
			)
		).toContain('no note contains');
	});

	it('reads only the notes of the named check', () => {
		expect(
			rejectProblem(
				'deprecated',
				'footerClassName',
				result({
					tests: false,
					deprecated: false,
					notes: ['test: closes: Error: `footerClassName` will be removed'],
				})
			)
		).toContain('no note contains');
	});
});
