import { appendFileSync } from 'node:fs';
import type { Reporter, Vitest } from 'vitest/node';

// Prints the coverage of `components/` and `utilities/` next to the floor in
// `coverage.thresholds` (vitest.config.ts), so a pull request shows the
// number that CI checks:
//  - on GitHub Actions, the job summary gets a table of each metric;
//  - Vitest itself fails the run when a metric is below its floor.
// The reporter only runs when coverage is on (`--coverage`, as in `test:ci`).

export const metrics = [
	'lines',
	'statements',
	'functions',
	'branches',
] as const;
type Metric = (typeof metrics)[number];

export type Totals = Record<Metric, number>;
export type Floors = Partial<Record<Metric, number>>;

// The istanbul CoverageMap that the v8 provider passes to `onCoverage`.
type CoverageMap = {
	getCoverageSummary: () => {
		toJSON: () => Record<Metric, { pct: number | string }>;
	};
};

const isCoverageMap = (value: unknown): value is CoverageMap =>
	typeof value === 'object' &&
	value !== null &&
	'getCoverageSummary' in value &&
	typeof value.getCoverageSummary === 'function';

// istanbul reports `pct` as the string "Unknown" when a metric has no items.
const toNumber = (pct: number | string) => (typeof pct === 'number' ? pct : 0);

export const totalsFromCoverageMap = (
	coverage: unknown
): Totals | undefined => {
	if (!isCoverageMap(coverage)) return undefined;
	const summary = coverage.getCoverageSummary().toJSON();
	return {
		lines: toNumber(summary.lines.pct),
		statements: toNumber(summary.statements.pct),
		functions: toNumber(summary.functions.pct),
		branches: toNumber(summary.branches.pct),
	};
};

export const coverageSummaryMarkdown = (totals: Totals, floors: Floors) => {
	const rows = metrics.map((metric) => {
		const floor = floors[metric];
		const status =
			floor === undefined ? '' : totals[metric] >= floor ? '✅' : '❌';
		return `| ${metric} | ${totals[metric].toFixed(2)}% | ${
			floor === undefined ? '–' : `${floor}%`
		} | ${status} |`;
	});
	return [
		'### Coverage of `components/` and `utilities/`',
		'',
		'| Metric | Coverage | Floor | |',
		'| --- | --- | --- | --- |',
		...rows,
		'',
		'The floor is `coverage.thresholds` in `vitest.config.ts`.',
		'',
	].join('\n');
};

export default class CoverageReporter implements Reporter {
	private floors: Floors = {};

	onInit(vitest: Vitest) {
		const thresholds = vitest.config.coverage.thresholds;
		if (!thresholds) return;
		metrics.forEach((metric) => {
			const value = thresholds[metric];
			if (typeof value === 'number') this.floors[metric] = value;
		});
	}

	onCoverage(coverage: unknown) {
		const totals = totalsFromCoverageMap(coverage);
		if (
			!totals ||
			process.env.GITHUB_ACTIONS !== 'true' ||
			!process.env.GITHUB_STEP_SUMMARY
		) {
			return;
		}
		appendFileSync(
			process.env.GITHUB_STEP_SUMMARY,
			coverageSummaryMarkdown(totals, this.floors)
		);
	}
}
