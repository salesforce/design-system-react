/*
 * Unit test for scripts/vitest-coverage-reporter.ts (a reporter in
 * vitest.config.ts; it runs when coverage is on, as in `npm run test:ci`).
 */
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'fs';
import { tmpdir } from 'os';
import path from 'path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import CoverageReporter, {
	coverageSummaryMarkdown,
	totalsFromCoverageMap,
} from '../vitest-coverage-reporter.ts';

const coverageMap = (pct) => ({
	getCoverageSummary: () => ({
		toJSON: () => ({
			lines: { pct: pct.lines },
			statements: { pct: pct.statements },
			functions: { pct: pct.functions },
			branches: { pct: pct.branches },
		}),
	}),
});

const vitestWithThresholds = (thresholds) => ({
	config: { coverage: { thresholds } },
});

describe('vitest-coverage-reporter', () => {
	let env;
	let dir;
	let summary;

	beforeEach(() => {
		env = { ...process.env };
		dir = mkdtempSync(path.join(tmpdir(), 'coverage-reporter-'));
		summary = path.join(dir, 'summary.md');
		writeFileSync(summary, '');
	});

	afterEach(() => {
		process.env = env;
		rmSync(dir, { recursive: true, force: true });
	});

	it('reads the totals from a coverage map', () => {
		expect(
			totalsFromCoverageMap(
				coverageMap({
					lines: 89.24,
					statements: 89.18,
					functions: 86.5,
					branches: 'Unknown',
				})
			)
		).toEqual({
			lines: 89.24,
			statements: 89.18,
			functions: 86.5,
			branches: 0,
		});
		expect(totalsFromCoverageMap(undefined)).toBeUndefined();
		expect(totalsFromCoverageMap({})).toBeUndefined();
	});

	it('marks each metric against its floor', () => {
		const markdown = coverageSummaryMarkdown(
			{ lines: 89.24, statements: 88.5, functions: 86.5, branches: 82.34 },
			{ lines: 89, statements: 89, functions: 86 }
		);

		expect(markdown).toContain('| lines | 89.24% | 89% | ✅ |');
		expect(markdown).toContain('| statements | 88.50% | 89% | ❌ |');
		expect(markdown).toContain('| branches | 82.34% | – |  |');
	});

	it('writes the table to the job summary on GitHub Actions', () => {
		process.env.GITHUB_ACTIONS = 'true';
		process.env.GITHUB_STEP_SUMMARY = summary;
		const reporter = new CoverageReporter();
		reporter.onInit(
			vitestWithThresholds({
				lines: 89,
				statements: 89,
				functions: 86,
				branches: 81,
				'components/**': { lines: 50 },
			})
		);
		reporter.onCoverage(
			coverageMap({ lines: 90, statements: 90, functions: 87, branches: 80 })
		);

		const written = readFileSync(summary, 'utf8');
		expect(written).toContain('### Coverage of `components/` and `utilities/`');
		expect(written).toContain('| branches | 80.00% | 81% | ❌ |');
	});

	it('writes nothing outside GitHub Actions', () => {
		delete process.env.GITHUB_ACTIONS;
		process.env.GITHUB_STEP_SUMMARY = summary;
		const reporter = new CoverageReporter();
		reporter.onInit(vitestWithThresholds({ lines: 89 }));
		reporter.onCoverage(
			coverageMap({ lines: 90, statements: 90, functions: 87, branches: 80 })
		);

		expect(readFileSync(summary, 'utf8')).toBe('');
	});
});
