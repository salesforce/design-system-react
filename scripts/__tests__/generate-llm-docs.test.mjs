/*
 * Test for scripts/generate-llm-docs.ts (`npm run build:llm-docs`).
 *
 * `test:ci` runs the tests before `build`, so this emits the declarations
 * itself (into a gitignored `.tmp-*` directory inside the repo, so `react`
 * types resolve from node_modules) and runs the generator on them.
 */
import { execFileSync } from 'child_process';
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from 'fs';
import { join } from 'path';
import { fileURLToPath } from 'url';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

const root = fileURLToPath(new URL('../..', import.meta.url));
const bin = (name) => join(root, 'node_modules/.bin', name);

let tmp;
let out;
const read = (path) => readFileSync(join(out, path), 'utf8');
/** The props-table row for `prop` in a component file */
const row = (file, prop) =>
	read(`components/${file}.md`)
		.split('\n')
		.find((line) => line.startsWith(`| \`${prop}\` |`));

beforeAll(() => {
	tmp = mkdtempSync(join(root, '.tmp-llm-docs-'));
	out = join(tmp, 'llms');
	const types = join(tmp, 'types');
	execFileSync(bin('tsc'), ['-p', 'tsconfig.dts.json', '--outDir', types], {
		cwd: root,
		stdio: 'pipe',
	});
	execFileSync(
		bin('tsx'),
		['scripts/generate-llm-docs.ts', '--types', types, '--out', out],
		{ cwd: root, stdio: 'pipe' }
	);
}, 120000);

afterAll(() => {
	if (tmp) rmSync(tmp, { recursive: true, force: true });
});

describe('generate-llm-docs', () => {
	it('writes a file for every public component', () => {
		// Independent of the generator: component directories whose index the
		// package root re-exports.
		const rootIndex = readFileSync(join(root, 'components/index.ts'), 'utf8');
		const exported = new Set(
			[...rootIndex.matchAll(/from '\.\/([^/']+)/g)].map(([, dir]) => dir)
		);
		const publicDirs = readdirSync(join(root, 'components')).filter(
			(dir) =>
				exported.has(dir) &&
				existsSync(join(root, 'components', dir, 'component.json'))
		);
		expect(publicDirs.length).toBeGreaterThan(40);

		const written = readdirSync(join(out, 'components'));
		expect(written.sort()).toEqual(publicDirs.map((dir) => `${dir}.md`).sort());

		const index = read('llms.txt');
		for (const dir of publicDirs) {
			expect(index).toContain(
				`(https://opensource.salesforce.com/design-system-react/components/${dir}.md)`
			);
		}
		expect(written).not.toContain('utilities.md');
		expect(written).not.toContain('settings.md');
	});

	it('writes llms.txt with install and import lines, and llms-full.txt with every component', () => {
		const index = read('llms.txt');
		expect(index).toMatch(/^# @salesforce\/design-system-react /);
		// The install tag follows publishConfig.tag (`rc` for 11.0.0-rc.N).
		const { publishConfig } = JSON.parse(
			readFileSync(new URL('../../package.json', import.meta.url), 'utf8')
		);
		expect(index).toContain(
			`npm install @salesforce/design-system-react${publishConfig?.tag ? `@${publishConfig.tag}` : ''}\n`
		);
		expect(index).not.toContain('@alpha');
		expect(index).toContain(
			"import Button from '@salesforce/design-system-react/components/button';"
		);

		const full = read('llms-full.txt');
		for (const file of readdirSync(join(out, 'components'))) {
			// Everything before the Types and Examples sections: description,
			// import lines and the props tables.
			const [api] = read(`components/${file}`).split(
				/\n## (?:Types|Examples)\n/
			);
			expect(full).toContain(api.trimEnd());
		}
	});

	it('takes a description the .d.ts drops from the component source JSDoc', () => {
		// Breadcrumb assigns `displayName`, so tsc emits it without its JSDoc.
		expect(read('components/breadcrumb.md').split('\n')[2]).toBe(
			'Use breadcrumbs to note the path of a record and help the user navigate back to the parent.'
		);
	});

	it('links to the hosted site, and never to the 0.10.x docs site', () => {
		const site = 'https://opensource.salesforce.com/design-system-react/';
		expect(read('llms.txt')).toContain(`[llms-full.txt](${site}llms-full.txt)`);
		expect(read('llms-full.txt')).not.toContain(
			'react.lightningdesignsystem.com'
		);
		for (const file of readdirSync(join(out, 'components'))) {
			expect(read(`components/${file}`)).not.toContain(
				'react.lightningdesignsystem.com'
			);
		}
		const relative = /\]\((?!https?:|#)[^)]*\)/;
		for (const file of ['llms.txt', 'llms-full.txt']) {
			const prose = read(file).replace(/```[\s\S]*?```/g, '');
			expect(prose).not.toMatch(relative);
		}
	});

	it('marks required props', () => {
		expect(row('combobox', 'selection')).toMatch(/\| Yes \|/);
		expect(row('simple-data-table', 'items')).toMatch(/\| Yes \|/);
		expect(row('combobox', 'value')).not.toMatch(/\| Yes \|/);
	});

	it('shows the replacement of a @deprecated prop', () => {
		expect(row('page-header', 'onRenderActions')).toContain(
			'**Deprecated.** Use `actions` instead.'
		);
		expect(row('progress-indicator', 'errorSteps')).toContain(
			"**Deprecated.** Set `status: 'error'` on the step."
		);
	});

	it('lists the values of a literal-union prop', () => {
		expect(row('tooltip', 'variant')).toContain(
			"`TooltipVariant` (`'base' \\| 'learnMore' \\| 'list-item'`)"
		);
	});

	it('merges the members of a union props type', () => {
		// Button's props are a union on `variant`; `iconVariant` comes from one member.
		expect(row('button', 'iconVariant')).toBeDefined();
		expect(row('button', 'variant')).toContain("'icon'");
	});

	it('includes every Storybook story, with the __examples__ files it renders', () => {
		const md = read('components/button.md');
		const stories = readFileSync(
			join(root, 'components/button/__docs__/Button.stories.jsx'),
			'utf8'
		);
		const exported = [...stories.matchAll(/^export const (\w+)/gm)];
		expect(md.match(/^\[Open in Storybook\]/gm)).toHaveLength(exported.length);
		// An args story keeps its own statements; the shared Template is in Setup.
		expect(md).toContain(
			'[Open in Storybook](https://opensource.salesforce.com/design-system-react/?path=/story/components-button--disabled)'
		);
		expect(md).toContain(
			'export const Disabled = Template.bind({});\nDisabled.args = {'
		);
		expect(md).toContain(
			"import Button from '@salesforce/design-system-react/components/button';"
		);
		const example = readFileSync(
			join(root, 'components/button/__examples__/base-neutral.jsx'),
			'utf8'
		);
		expect(md).toContain(
			`\`components/button/__examples__/base-neutral.jsx\`:\n\n\`\`\`jsx\n${example}`
		);
	});

	it('keeps llms-full.txt to the props and one example per component', () => {
		const full = read('llms-full.txt');
		// About 120k tokens: small enough to load into one context window.
		expect(full.length).toBeLessThan(480_000);
		expect(full).not.toContain('\n## Types\n');
		expect(full).not.toContain('[Open in Storybook]');
		for (const file of readdirSync(join(out, 'components'))) {
			expect(full).toContain(
				`(https://opensource.salesforce.com/design-system-react/components/${file})`
			);
		}
		// The component file keeps every story.
		expect(read('components/combobox.md')).toContain('\n## Types\n');
	});
});
