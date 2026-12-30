/*
 * Test setup for LLM-docs eval answers: the repo's jsdom setup (StrictMode,
 * jest-dom matchers, browser API mocks), and a console budget of 0. Any
 * `console.error` or `console.warn` during a test fails it, as an unexpected
 * warning fails the repo's own suite.
 */
import '../../vitest.setup.ts';
import { afterEach, beforeEach } from 'vitest';

const methods = ['error', 'warn'] as const;
let messages: string[] = [];

beforeEach(() => {
	messages = [];
});

for (const method of methods) {
	const original = console[method];
	console[method] = (...args: unknown[]) => {
		messages.push(`console.${method}: ${args.map(String).join(' ')}`);
		original(...args);
	};
}

afterEach(() => {
	if (messages.length) {
		throw new Error(`Unexpected console output: ${messages.join(' | ')}`);
	}
});
