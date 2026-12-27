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
/** The component files, without the `<name>.examples.md` overflow files */
const componentFiles = () =>
	readdirSync(join(out, 'components')).filter(
		(file) => !file.endsWith('.examples.md')
	);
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

		const written = componentFiles();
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
		for (const file of componentFiles()) {
			// Everything before the Types and Examples sections: description,
			// import lines and the props tables.
			const [api] = read(`components/${file}`).split(
				/\n## (?:Types|Examples)\n/
			);
			expect(full).toContain(api.trimEnd());
		}
	});

	it('puts the quick start, the rules and component groups in llms.txt', () => {
		const index = read('llms.txt');
		const rules = readFileSync(join(root, 'docs/llms-rules.md'), 'utf8');
		expect(read('rules.md')).toBe(rules);
		expect(index).toContain(rules.trimEnd());
		expect(read('llms-full.txt')).toContain(rules.trimEnd());
		expect(index).toContain("Settings.setAppElement('#root');");
		expect(index).toContain('**Callbacks are `(event, data)`.**');
		// Rules come before the components, and every component is in one group.
		expect(index.indexOf('## Rules')).toBeLessThan(
			index.indexOf('## Components')
		);
		for (const group of [
			'App setup',
			'Forms',
			'Data display',
			'Overlays and feedback',
			'Navigation and layout',
		])
			expect(index).toContain(`\n### ${group}\n`);
		expect(index).not.toContain('### Other');
		for (const file of componentFiles()) {
			const link = `(https://opensource.salesforce.com/design-system-react/components/${file})`;
			expect(index.split(link).length - 1, file).toBe(1);
			// The SLDS<Name> aliases are in the rules, not in each file.
			expect(read(`components/${file}`)).not.toContain('also exported as');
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

	it('leaves the deprecated root aliases out of the root imports', () => {
		const rootImport = (file) =>
			read(`components/${file}.md`)
				.split('\n')
				.find((line) =>
					line.endsWith("from '@salesforce/design-system-react';")
				);
		expect(rootImport('date-picker')).toContain('DatePicker');
		expect(rootImport('date-picker')).not.toMatch(/\bDatepicker\b/);
		expect(rootImport('split-view')).not.toMatch(/\bSplitview\b/);
		expect(rootImport('menu-dropdown')).not.toMatch(/\bDropdown\b/);
		expect(rootImport('vertical-navigation')).not.toMatch(/\bNavigation\b/);
		expect(rootImport('tooltip')).not.toMatch(/\bPopoverTooltip\b/);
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

	it('lists the callbacks of an events prop with their signatures', () => {
		expect(row('combobox', 'events.onSelect')).toContain(
			'data: { selection: ComboboxOption[] }) => void'
		);
		expect(row('color-picker', 'events.onChange')).toMatch(
			/data: \{ color: string; isValid\?: boolean \}\) => void` \| Yes \|/
		);
		// Not for an object prop that is not a set of callbacks.
		expect(row('date-picker', 'value.getTime')).toBeUndefined();
		expect(read('llms-full.txt')).toContain('| `events.onSelect` |');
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
		const md = read('components/checkbox.md');
		const stories = readFileSync(
			join(root, 'components/checkbox/__docs__/Checkbox.stories.tsx'),
			'utf8'
		);
		const exported = [...stories.matchAll(/^export const (\w+)/gm)];
		const recipes = [...stories.matchAll(/tags: \['!controls', 'recipe'\]/g)];
		const examples = md.slice(md.indexOf('\n## Examples\n'));
		// One heading per recipe story, plus one for the stories that only set props.
		expect(recipes.length).toBeGreaterThan(0);
		expect(recipes.length).toBeLessThan(exported.length);
		expect(examples.match(/^### /gm)).toHaveLength(recipes.length + 1);
		// One Storybook link per component, not one per story.
		expect(md.match(/\?path=\/docs\/components-checkbox--docs/g)).toHaveLength(
			1
		);
		// An args story is written out as the component with the args in place.
		expect(md).toContain(
			'// Base\n<Checkbox checked={false} id="checkbox-base"'
		);
		expect(md).toContain(
			"import Checkbox from '@salesforce/design-system-react/components/checkbox';"
		);
		// The __examples__ file is shown as it is, with the package root import.
		const example = readFileSync(
			join(root, 'components/checkbox/__examples__/default.tsx'),
			'utf8'
		);
		expect(example).toContain("from '@salesforce/design-system-react'");
		const block = md.slice(
			md.indexOf(
				'`default.tsx` (from `components/checkbox/__examples__/default.tsx`):'
			)
		);
		expect(block).toMatch(/^[^\n]+\n\n```tsx\n/);
		expect(block.split('```')[1]).toContain(
			"import {\n\tCheckbox,\n\ttype CheckboxChangeHandler,\n} from '@salesforce/design-system-react';"
		);
	});

	it('writes a recipe story as its typed __examples__ file', () => {
		const md = read('components/modal.md');
		const source = readFileSync(
			join(root, 'components/modal/__examples__/default.tsx'),
			'utf8'
		);
		const block = md.slice(
			md.indexOf(
				'### Default\n\n`default.tsx` (from `components/modal/__examples__/default.tsx`):'
			)
		);
		// The file is shown as it is: it already imports the package root.
		expect(block.split('```')[1]).toBe(`tsx\n${source.trimEnd()}\n`);
		expect(source).toContain(
			"import { Button, Modal } from '@salesforce/design-system-react';"
		);
		// Storybook's recipe code (`?raw`, `recipeParameters`, `useArgs`) and
		// the args stories that only open the meta's wrapper are left out.
		expect(md).not.toMatch(/\?raw|recipeParameters|useArgs|isOpen=\{false\}/);
		expect(md).not.toContain('### Variants');
	});

	it('writes args stories without their fn() spies', () => {
		const md = read('components/button.md');
		expect(md).not.toContain('fn()');
		expect(md).toContain('// Brand\n<Button label="Brand" variant="brand" />');
		// A story with its own render is written out, with the args in place.
		expect(md).toContain(
			'<Button label="Track Me" variant="neutral" data-analytics-id="button-123" />'
		);
		// The recipe is shown once, under the story that renders it.
		expect(
			md.match(
				/`base-neutral\.tsx` \(from `components\/button\/__examples__\/base-neutral\.tsx`\):/g
			)
		).toHaveLength(1);
	});

	it('writes the stories that only set props as one Variants block of JSX', () => {
		const md = read('components/badge.md');
		const block = md.slice(md.indexOf('\n### Variants\n'));
		const code = block.split('```')[1];
		expect(code).toMatch(
			/^tsx\nimport Badge from '@salesforce\/design-system-react\/components\/badge';\n/
		);
		expect(code).toContain(
			'// Inverse Badge\n<Badge content="Inverse Badge" color="inverse" />'
		);
		// The variants are not also written out as stories of their own.
		expect(md).not.toContain('### Inverse Badge');
		expect(md.match(/^### Variants$/gm)).toHaveLength(1);
		// A Variants line has only literal props, and no trailing commas.
		for (const file of componentFiles()) {
			const variants = read(`components/${file}`).split('\n### Variants\n')[1];
			if (!variants) continue;
			for (const line of variants.split('```')[1].split('\n'))
				if (line.startsWith('<')) {
					expect(line, file).toMatch(/ \/>$/);
					expect(line, file).not.toMatch(/,\s*[}\]]/);
					expect(line, file).not.toMatch(
						/=\{(?!(?:true|false|null)\})[a-z]\w*\}/i
					);
				}
		}
	});

	it('writes examples an app can use: no Storybook code or repo-relative imports', () => {
		const files = readdirSync(join(out, 'components'));
		for (const file of files) {
			const md = read(`components/${file}`);
			const code = (md.match(/```[\s\S]*?```/g) ?? []).join('\n');
			expect(code, file).not.toMatch(/from '@?storybook/);
			expect(code, file).not.toContain('~/components');
			expect(code, file).not.toMatch(/from '\.\.\//);
			expect(code, file).not.toMatch(/^export default \{/m);
			expect(md, file).not.toContain('Open in Storybook');
		}
	});

	it('moves the stories over the size budget to a <name>.examples.md file', () => {
		const files = readdirSync(join(out, 'components'));
		for (const file of files.filter((f) => !f.endsWith('.examples.md'))) {
			const name = file.replace(/\.md$/, '');
			const overflow = `${name}.examples.md`;
			if (files.includes(overflow)) {
				expect(read(`components/${file}`)).toContain(
					`More stories: [${overflow}](https://opensource.salesforce.com/design-system-react/components/${overflow})`
				);
			} else {
				// The Types block is not counted in the budget.
				const [md] = read(`components/${file}`).split('\n## Types\n');
				expect(md.length, file).toBeLessThan(48_000);
			}
		}
		expect(files).toContain('simple-data-table.examples.md');
	});

	it('keeps llms-full.txt to the props and one example per component', () => {
		const full = read('llms-full.txt');
		// About 120k tokens: small enough to load into one context window.
		expect(full.length).toBeLessThan(480_000);
		expect(full).not.toContain('\n## Types\n');
		expect(full).not.toContain('Open in Storybook');
		for (const file of componentFiles()) {
			expect(full).toContain(
				`(https://opensource.salesforce.com/design-system-react/components/${file})`
			);
		}
		// The component file keeps every story.
		expect(read('components/combobox.md')).toContain('\n## Types\n');
	});

	it('links the migration guide before the components, with absolute links', () => {
		const index = read('llms.txt');
		const entry =
			'- [Migrating from 0.10.x](https://opensource.salesforce.com/design-system-react/docs/migration-v11.md)';
		expect(index).toContain(entry);
		expect(index.indexOf('\n## Guides\n')).toBeLessThan(
			index.indexOf('\n## Components\n')
		);
		const guide = read('docs/migration-v11.md');
		expect(guide).toMatch(/^# Migrating from 0\.10\.x to v11/);
		expect(read('llms-full.txt')).toContain('# Migrating from 0.10.x to v11');
		// Repo-relative links (../CHANGELOG.md, __tests__/…) have no target on the
		// hosted site.
		for (const md of [guide, read('llms-full.txt')]) {
			expect(md).not.toMatch(/\]\((?!https?:|#)[^)]*\)/);
		}
		expect(guide).toMatch(
			/\]\(https:\/\/github\.com\/salesforce\/design-system-react\/blob\/v[^/]+\/CHANGELOG\.md\)/
		);
	});
});
