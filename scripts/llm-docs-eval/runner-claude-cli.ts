/*
 * Runs one eval task with the `claude` CLI in headless mode. The agent gets
 * only the Read, Glob and Grep tools, confined (`--restricted`) to a temp
 * workspace that holds the docs, and no CLAUDE.md, memory, hooks or MCP
 * servers (`--bare`, `--strict-mcp-config`). Another runner (the Agent SDK,
 * the Messages API) can replace this one if it returns the same shape.
 *
 * `--bare` also skips the user's settings, where sign-in often lives (an
 * `apiKeyHelper`, or Bedrock and gateway variables in `env`). `authSettings`
 * copies only those keys into a private file outside the agent's workspace,
 * which the child reads with `--settings`.
 */
import { spawn } from 'child_process';
import {
	existsSync,
	mkdtempSync,
	readFileSync,
	rmSync,
	writeFileSync,
} from 'fs';
import { homedir, tmpdir } from 'os';
import { join } from 'path';

import { parseStreamJson, toolUses } from '../llm-docs-eval-lib.ts';

export interface RunInput {
	systemPrompt: string;
	prompt: string;
	/** The agent's working folder; its tools cannot leave it */
	workspace: string;
	model: string;
	maxBudgetUsd: number;
	timeoutMs: number;
	/** A settings file for `--settings` (see `writeAuthSettings`) */
	settingsFile: string | null;
}

export interface RunOutput {
	/** The final reply, or `""` when the run gave none */
	reply: string;
	costUsd: number;
	turns: number;
	/** The model id the CLI reports, when known */
	model: string | null;
	tools: ReturnType<typeof toolUses>;
	/** Why the run did not give a reply, when it did not */
	error: string | null;
	/** The stream-json transcript, for the run folder */
	transcript: string;
}

/**
 * Variables that tie a child CLI to the session that started it (an agent
 * that runs the eval). The child must start a clean session of its own.
 * Provider variables (Bedrock, a gateway) stay so the child can sign in.
 */
const SESSION_VARIABLES = [
	/^CLAUDECODE$/,
	/^CLAUDE_CODE_ENTRYPOINT$/,
	/^CLAUDE_CODE_SESSION/,
	/^CLAUDE_CODE_MESSAGING/,
	/^CLAUDE_CODE_CHILD/,
	/^CLAUDE_CODE_SSE_PORT$/,
];

export function childEnv(env: NodeJS.ProcessEnv): NodeJS.ProcessEnv {
	return Object.fromEntries(
		Object.entries(env).filter(
			([key]) => !SESSION_VARIABLES.some((pattern) => pattern.test(key))
		)
	);
}

const AUTH_KEYS = [
	'apiKeyHelper',
	'awsAuthRefresh',
	'awsCredentialExport',
	'gcpAuthRefresh',
	'env',
] as const;

/** The sign-in keys of a Claude Code settings object, and nothing else. */
export function authSettings(settings: unknown): Record<string, unknown> {
	if (typeof settings !== 'object' || settings === null) return {};
	return Object.fromEntries(
		Object.entries(settings).filter(
			([key, value]) =>
				AUTH_KEYS.some((authKey) => authKey === key) &&
				value !== null &&
				value !== undefined
		)
	);
}

/**
 * Write the sign-in keys of the user's settings to a private temp file.
 * Returns `null` when the user has none (an `ANTHROPIC_API_KEY` in the
 * environment is then the sign-in), and a `remove` to call at the end.
 */
export function writeAuthSettings(): {
	file: string | null;
	remove: () => void;
} {
	const configDir = process.env.CLAUDE_CONFIG_DIR ?? join(homedir(), '.claude');
	const source = join(configDir, 'settings.json');
	const auth = existsSync(source)
		? authSettings(JSON.parse(readFileSync(source, 'utf8')))
		: {};
	if (!Object.keys(auth).length) return { file: null, remove: () => {} };
	const dir = mkdtempSync(join(tmpdir(), 'llm-docs-eval-auth-'));
	const file = join(dir, 'settings.json');
	writeFileSync(file, JSON.stringify(auth), { mode: 0o600 });
	return {
		file,
		remove: () => rmSync(dir, { recursive: true, force: true }),
	};
}

export function runClaude(input: RunInput): Promise<RunOutput> {
	const args = [
		'-p',
		input.prompt,
		'--bare',
		'--restricted',
		'--strict-mcp-config',
		'--no-session-persistence',
		'--tools',
		'Read,Glob,Grep',
		'--system-prompt',
		input.systemPrompt,
		'--model',
		input.model,
		'--max-budget-usd',
		String(input.maxBudgetUsd),
		'--output-format',
		'stream-json',
		'--verbose',
		...(input.settingsFile ? ['--settings', input.settingsFile] : []),
	];

	return new Promise((resolve) => {
		const child = spawn('claude', args, {
			cwd: input.workspace,
			env: childEnv(process.env),
			stdio: ['ignore', 'pipe', 'pipe'],
		});
		let stdout = '';
		let stderr = '';
		child.stdout.on('data', (chunk: Buffer) => {
			stdout += chunk.toString();
		});
		child.stderr.on('data', (chunk: Buffer) => {
			stderr += chunk.toString();
		});
		const timer = setTimeout(() => child.kill('SIGTERM'), input.timeoutMs);

		let finished = false;
		const finish = (spawnError: string | null) => {
			if (finished) return;
			finished = true;
			clearTimeout(timer);
			const events = parseStreamJson(stdout);
			const init = events.find(
				(event) => event.type === 'system' && event.subtype === 'init'
			);
			const result = [...events]
				.reverse()
				.find((event) => event.type === 'result');
			const reply =
				result && typeof result.result === 'string' ? result.result : '';
			let error = spawnError;
			if (!error && !result) {
				error = `no result event (exit ${child.exitCode ?? 'killed'}): ${stderr.trim().split('\n').at(-1) ?? ''}`;
			} else if (!error && result?.is_error) {
				error = `the run ended with "${String(result.subtype)}": ${reply.slice(0, 200)}`;
			}
			resolve({
				reply,
				costUsd:
					typeof result?.total_cost_usd === 'number'
						? result.total_cost_usd
						: 0,
				turns: typeof result?.num_turns === 'number' ? result.num_turns : 0,
				model: typeof init?.model === 'string' ? init.model : null,
				tools: toolUses(events),
				error,
				transcript: stdout,
			});
		};
		child.on('error', (error) =>
			finish(`could not start claude: ${error.message}`)
		);
		child.on('close', () => finish(null));
	});
}
