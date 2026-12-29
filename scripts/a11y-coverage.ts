/*
 * Generate docs/accessibility-coverage.md: one row for each component folder,
 * with the accessibility checks that exist for it.
 *
 *   - Opens or expands: the component source (not its tests, stories or
 *     examples) renders a popup or disclosure. It imports Dialog, react-modal,
 *     MenuDropdown, Popover, Modal or Tooltip as a value, or it renders
 *     `aria-expanded`. `OPENS_OVERRIDES` corrects the components that these
 *     rules get wrong.
 *   - Axe, open state: a `*.browser.test.jsx` in the component's `__tests__`
 *     calls `expectNoAxeViolations(` (components/__tests__/axe.ts). The script
 *     cannot prove that the test renders the open state; the rule in AGENTS.md
 *     and code review cover that.
 *   - Keyboard test: a test in the component's `__tests__` sends keys
 *     (`userEvent.keyboard`, `userEvent.tab`, `fireEvent.keyDown`,
 *     `fireEvent.keyUp`). A shared test in `components/__tests__` counts for
 *     each component folder it imports.
 *   - Screen-reader check: the record in
 *     docs/accessibility-screen-reader-checks.json, which is kept by hand (or
 *     written by an agent run of the screen-reader check).
 *
 * A test in scripts/__tests__/a11y-coverage.test.mjs fails when the committed
 * page is not the generated output.
 *
 * Usage:
 *   tsx scripts/a11y-coverage.ts          write the page
 *   tsx scripts/a11y-coverage.ts --check  exit 1 if the page is stale
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'fs';
import { join } from 'path';
import { fileURLToPath } from 'url';
import prettier from 'prettier';

export const COMMAND = 'npm run docs:a11y-coverage';
const root = fileURLToPath(new URL('..', import.meta.url));
export const PAGE = 'docs/accessibility-coverage.md';
export const CHECKS = 'docs/accessibility-screen-reader-checks.json';

/** Folders in `components/` that are not components. */
const NOT_COMPONENTS = new Set([
	'__tests__',
	'forms',
	'utilities',
	'icon-settings',
	'portal-settings',
]);

/**
 * Components the "opens or expands" rules get wrong, with the reason. `true`
 * marks a component that opens a popup the rules do not see.
 */
export const OPENS_OVERRIDES: Record<string, { opens: boolean; why: string }> =
	{
		'button-group': {
			opens: true,
			why: 'renders a MenuDropdown passed as a child (the more-actions menu)',
		},
		'docked-composer': {
			opens: true,
			why: 'opens and minimizes its panel (`isOpen`) with no `aria-expanded`',
		},
		files: {
			opens: true,
			why: 'renders the `moreActionsDropdown` MenuDropdown passed as a prop',
		},
	};

const POPUP_IMPORT =
	/^import\s+(?!type\b)[^;]*?from\s+'(?:\.\.\/)+(?:utilities\/dialog|modal|menu-dropdown|popover|tooltip)(?:\/[^']*)?'|^import\s+(?!type\b)[^;]*?from\s+'react-modal'/m;
const ARIA_EXPANDED = /aria-expanded=\{|'aria-expanded':/;
const AXE_CALL = /\bexpectNoAxeViolations\(/;
const KEYBOARD =
	/\buserEvent\.(?:keyboard|tab)\(|\bfireEvent\.key(?:Down|Up)\(/;

/** The component source renders a popup or a disclosure. */
export const sourceOpens = (sources: string[]): boolean =>
	sources.some((s) => POPUP_IMPORT.test(s) || ARIA_EXPANDED.test(s));

/** The test calls the shared axe helper. */
export const hasAxeCall = (test: string): boolean => AXE_CALL.test(test);

/** The test sends keys to the component. */
export const hasKeyboard = (test: string): boolean => KEYBOARD.test(test);

/** The component folders a shared test in `components/__tests__` imports. */
export const importedComponents = (test: string): string[] => [
	...new Set(
		[...test.matchAll(/from\s+'\.\.\/([a-z][a-z-]*)(?:\/[^']*)?'/g)].map(
			(m) => m[1]
		)
	),
];

export interface ScreenReaderCheck {
	/** YYYY-MM-DD */
	date: string;
	/** "agent", or the GitHub login of the person who did the check. */
	by: string;
	/** For example "VoiceOver (macOS 26.7)". */
	screenReader: string;
	/** For example "Safari 26.7". */
	browser: string;
	result: 'pass' | 'issues';
	/** The pull request that recorded the check. */
	pr?: number;
}

export interface Row {
	name: string;
	displayName: string;
	opens: boolean;
	opensOverride?: string;
	axeFiles: string[];
	keyboardFiles: string[];
	check?: ScreenReaderCheck;
}

const read = (path: string) => readFileSync(path, 'utf8');

const filesIn = (dir: string, skipDirs: (name: string) => boolean): string[] =>
	existsSync(dir)
		? readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
				const path = join(dir, entry.name);
				if (entry.isDirectory())
					return skipDirs(entry.name) ? [] : filesIn(path, skipDirs);
				return [path];
			})
		: [];

const isSource = (path: string) =>
	/\.(?:tsx?|jsx?)$/.test(path) && !/\.d\.ts$/.test(path);
const isTest = (path: string) => /\.test\.(?:tsx?|jsx?)$/.test(path);

/** Read the repo and build one row for each component folder. */
export function collect(dir = root): Row[] {
	const components = join(dir, 'components');
	const rel = (path: string) => path.slice(dir.length).replace(/^\//, '');
	const checksPath = join(dir, CHECKS);
	const checks: Record<string, ScreenReaderCheck> = existsSync(checksPath)
		? JSON.parse(read(checksPath))
		: {};

	const sharedKeyboard = new Map<string, string[]>();
	for (const path of filesIn(join(components, '__tests__'), () => true)) {
		if (!isTest(path)) continue;
		const test = read(path);
		if (!hasKeyboard(test)) continue;
		for (const name of importedComponents(test))
			sharedKeyboard.set(name, [
				...(sharedKeyboard.get(name) ?? []),
				rel(path),
			]);
	}

	const names = readdirSync(components, { withFileTypes: true })
		.filter((d) => d.isDirectory() && !NOT_COMPONENTS.has(d.name))
		.map((d) => d.name)
		.sort();

	return names.map((name) => {
		const folder = join(components, name);
		const sources = filesIn(folder, (d) => /^__\w+__$/.test(d))
			.filter(isSource)
			.map(read);
		const tests = filesIn(join(folder, '__tests__'), () => false).filter(
			isTest
		);
		const metaPath = join(folder, 'component.json');
		const meta = existsSync(metaPath) ? JSON.parse(read(metaPath)) : {};
		const override = OPENS_OVERRIDES[name];
		return {
			name,
			displayName: meta['display-name'] ?? name,
			opens: override ? override.opens : sourceOpens(sources),
			opensOverride: override?.why,
			axeFiles: tests
				.filter((t) => /\.browser\.test\./.test(t) && hasAxeCall(read(t)))
				.map(rel),
			keyboardFiles: [
				...tests.filter((t) => hasKeyboard(read(t))).map(rel),
				...(sharedKeyboard.get(name) ?? []),
			],
			check: checks[name],
		};
	});
}

const base = (path: string) => path.slice(path.lastIndexOf('/') + 1);
const link = (path: string) => `[${base(path)}](../${path})`;

const checkCell = (check?: ScreenReaderCheck): string => {
	if (!check) return 'Not recorded';
	const kind =
		check.by === 'agent' ? 'Agent check' : `Manual check (${check.by})`;
	const pr = check.pr
		? `, [#${check.pr}](https://github.com/salesforce/design-system-react/pull/${check.pr})`
		: '';
	return `${kind} ${check.date}: ${check.result} (${check.screenReader}, ${check.browser}${pr})`;
};

/** The page, before Prettier. */
export function render(rows: Row[]): string {
	const opening = rows.filter((r) => r.opens);
	const opensWithAxe = opening.filter((r) => r.axeFiles.length > 0);
	const withKeyboard = rows.filter((r) => r.keyboardFiles.length > 0);
	const agentChecks = rows.filter((r) => r.check?.by === 'agent');
	const manualChecks = rows.filter((r) => r.check && r.check.by !== 'agent');
	const gaps = opening.filter((r) => r.axeFiles.length === 0);

	const table = rows.map((r) =>
		[
			r.displayName === r.name
				? `\`${r.name}\``
				: `${r.displayName} (\`${r.name}\`)`,
			r.opens ? (r.opensOverride ? 'Yes¹' : 'Yes') : 'No',
			r.axeFiles.length ? r.axeFiles.map(link).join(', ') : '—',
			r.keyboardFiles.length ? r.keyboardFiles.map(link).join(', ') : '—',
			checkCell(r.check),
			r.opens && r.axeFiles.length === 0 ? 'Needs open-state axe' : '',
		].join(' | ')
	);

	return `<!-- Generated by scripts/a11y-coverage.ts. Do not edit; run \`${COMMAND}\`. -->

# Accessibility coverage

This page lists, for each component, the accessibility checks that exist. A script makes it from the component source, the tests and [\`accessibility-screen-reader-checks.json\`](accessibility-screen-reader-checks.json). A test fails when this page is out of date. To update it, run \`${COMMAND}\`.

## Summary

- ${rows.length} components. ${opening.length} open or expand a popup or a disclosure.
- ${opensWithAxe.length} of the ${opening.length} that open or expand have an open-state axe test.
- ${withKeyboard.length} of ${rows.length} have a test that sends keys.
- ${agentChecks.length} have an agent screen-reader check on record. ${manualChecks.length} have a manual screen-reader check on record.
- Gaps: ${gaps.length ? gaps.map((r) => `\`${r.name}\``).join(', ') : 'none'}.

## Components

| Component | Opens or expands | Axe, open state | Keyboard test | Screen-reader check | Gap |
| --- | --- | --- | --- | --- | --- |
${table.map((line) => `| ${line} |`).join('\n')}

${Object.entries(OPENS_OVERRIDES)
	.map(([name, { why }]) => `¹ \`${name}\` ${why}.`)
	.join('\n\n')}

## How the columns are made

- **Opens or expands:** the component source (not its tests, stories or examples) imports Dialog, react-modal, MenuDropdown, Popover, Modal or Tooltip as a value, or renders \`aria-expanded\`. A short override list in the script corrects the components that these rules get wrong.
- **Axe, open state:** a \`*.browser.test.jsx\` file in the component's \`__tests__\` folder calls \`expectNoAxeViolations()\` from \`components/__tests__/axe.ts\`. See [Automated Accessibility Assertions](codebase-overview.md#automated-accessibility-assertions).
- **Keyboard test:** a test in the component's \`__tests__\` folder sends keys (\`userEvent.keyboard\`, \`userEvent.tab\`, \`fireEvent.keyDown\` or \`fireEvent.keyUp\`). A shared test in \`components/__tests__\` counts for each component it imports.
- **Screen-reader check:** the latest record in [\`accessibility-screen-reader-checks.json\`](accessibility-screen-reader-checks.json). "Agent check" means an agent ran VoiceOver with Safari and compared the spoken output with the expected role, name and state. "Manual check" means a person did the check. The manual checks still to do are items in [\`ROADMAP.md\`](../ROADMAP.md#p2--accessibility-coverage).

## What this page cannot prove

- An axe call does not prove that the test renders the open state. The rule in \`AGENTS.md\` ("Run axe on the open state") and code review cover that.
- A test that sends keys does not prove that the keyboard pattern is complete.
- axe and an agent check do not judge the experience: verbosity, reading order, or whether a label makes sense. Only a manual check does that.
`;
}

/** The page, as committed. */
export const generate = async (dir = root): Promise<string> =>
	prettier.format(render(collect(dir)), {
		...(await prettier.resolveConfig(join(dir, PAGE))),
		parser: 'markdown',
	});

if (process.argv[1] === fileURLToPath(import.meta.url)) {
	const page = await generate();
	const path = join(root, PAGE);
	if (process.argv.includes('--check')) {
		if (!existsSync(path) || read(path) !== page) {
			console.error(`${PAGE} is out of date. Run \`${COMMAND}\`.`);
			process.exit(1);
		}
	} else {
		writeFileSync(path, page);
		console.log(`Wrote ${PAGE}.`);
	}
}
