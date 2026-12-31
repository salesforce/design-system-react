import { describe, expect, it } from 'vitest';
import {
	addMigrationEntries,
	knownHeadings,
	migrationSummary,
} from '../migration-guide.ts';

const GUIDE = `# Migrating

## Cross-cutting patterns

Text.

## Per-component changes

Status:

- **Breaking**: a type error.

### Several components

- **Breaking** (\`Alert\`, \`Toast\`): \`icon\` any node → an \`Icon\` element

### \`Alert\`

- **Non-breaking**: \`variant\` required → optional

### \`Combobox\`

- **Deprecated**: \`singleInputDisabled\` → \`disabled\`
`;

const body = (sections) =>
	`### Additional description\n\nText.\n\n### Migration\n\n${sections}\n\n### Changelog\n\nNone\n`;

describe('addMigrationEntries', () => {
	it('adds a bullet to the end of an existing heading', () => {
		const result = addMigrationEntries(GUIDE, [
			{ number: 7, body: body('#### `Alert`\n\n- **Breaking**: `a` → `b`') },
		]);
		expect(result.guide).toBe(
			GUIDE.replace('optional\n', 'optional\n- **Breaking**: `a` → `b`\n')
		);
		expect(result.added).toEqual([
			{ number: 7, heading: '`Alert`', text: '**Breaking**: `a` → `b`' },
		]);
		expect(result.pending).toEqual([]);
	});

	it('adds a missing heading in name order, after Several components', () => {
		const result = addMigrationEntries(GUIDE, [
			{ number: 8, body: body('#### `Button`\n\n- **Breaking**: `x` → `y`') },
			{
				number: 9,
				body: body('#### `Accordion`\n\n- **Breaking**: `p` → `q`'),
			},
			{ number: 10, body: body('#### `Tree`\n\n- **Breaking**: `m` → `n`') },
		]);
		const headings = result.guide
			.split('\n')
			.filter((line) => line.startsWith('### '));
		expect(headings).toEqual([
			'### Several components',
			'### `Accordion`',
			'### `Alert`',
			'### `Button`',
			'### `Combobox`',
			'### `Tree`',
		]);
		expect(result.guide).toContain(
			'### `Button`\n\n- **Breaking**: `x` → `y`\n\n### `Combobox`'
		);
		expect(
			result.guide.endsWith('### `Tree`\n\n- **Breaking**: `m` → `n`\n')
		).toBe(true);
	});

	it('keeps PR order and continuation lines, and stops at the next ## section', () => {
		const guide = `${GUIDE}\n## Next\n\nMore.\n`;
		const result = addMigrationEntries(guide, [
			{
				number: 1,
				body: body('#### `Combobox`\n\n- **Breaking**: one\n  more text'),
			},
			{ number: 2, body: body('#### `Combobox`\n\n- **Breaking**: two') },
		]);
		expect(result.guide).toContain(
			'- **Deprecated**: `singleInputDisabled` → `disabled`\n- **Breaking**: one\n  more text\n- **Breaking**: two\n\n## Next\n\nMore.\n'
		);
	});

	it('returns the guide unchanged for PRs with no entries', () => {
		const result = addMigrationEntries(GUIDE, [
			{ number: 1, body: 'No section.' },
			{ number: 2, body: body('None') },
			{ number: 3, body: body('#### `Alert`\n\n- None') },
		]);
		expect(result).toEqual({ guide: GUIDE, added: [], pending: [] });
	});

	it('lists an unknown heading and a bullet with no heading as pending', () => {
		const known = new Set(['Several components', '`Alert`', '`Combobox`']);
		const result = addMigrationEntries(
			GUIDE,
			[
				{
					number: 4,
					body: body(
						'- **Breaking**: no heading\n\n#### `Alrt`\n\n- **Breaking**: typo'
					),
				},
			],
			known
		);
		expect(result.guide).toBe(GUIDE);
		expect(
			result.pending.map(({ heading, reason }) => [heading, reason])
		).toEqual([
			['', 'no `####` component heading'],
			[
				'`Alrt`',
				'the heading is not a component export or a heading in the guide',
			],
		]);
	});

	it('adds nothing to a guide whose section is still a table', () => {
		const table =
			'## Per-component changes\n\n| Component | 0.10.x | v11 | Status |\n| --- | --- | --- | --- |\n| `Alert` | a | b | Breaking |\n';
		const result = addMigrationEntries(table, [
			{ number: 5, body: body('#### `Alert`\n\n- **Breaking**: `a` → `b`') },
		]);
		expect(result.guide).toBe(table);
		expect(result.pending).toEqual([
			{
				number: 5,
				heading: '`Alert`',
				text: '**Breaking**: `a` → `b`',
				reason: '`## Per-component changes` has no `###` component headings',
			},
		]);
	});
});

describe('knownHeadings', () => {
	it('adds the headings that are already in the guide', () => {
		const headings = knownHeadings(
			'',
			'## Per-component changes\n\n### `DataTable`\n\n- a\n'
		);
		expect([...headings]).toEqual(['Several components', '`DataTable`']);
	});

	it('leaves out the ### headings of the other sections', () => {
		const guide = [
			'# Migration',
			'',
			'## Platform changes',
			'',
			'### React 19',
			'',
			'## Per-component changes',
			'',
			'### `Combobox`',
			'',
			'- a',
			'',
			'## FAQ',
			'',
			'### Why?',
			'',
		].join('\n');
		expect([...knownHeadings('', guide)]).toEqual([
			'Several components',
			'`Combobox`',
		]);
	});

	it('adds no guide headings when the guide has no Per-component changes', () => {
		expect([...knownHeadings('', '### `DataTable`\n')]).toEqual([
			'Several components',
		]);
	});

	it('lists the exported names in backticks, and Several components', () => {
		const headings = knownHeadings(
			[
				"export { default as Alert } from './alert';",
				"export { default as SLDSAlert } from './alert';",
				"export { Combobox, type ComboboxProps } from './combobox';",
				"export type { ButtonProps } from './button';",
				"export * from './utilities';",
			].join('\n')
		);
		expect([...headings].sort()).toEqual(
			[
				'Several components',
				'`Alert`',
				'`ButtonProps`',
				'`Combobox`',
				'`ComboboxProps`',
				'`SLDSAlert`',
			].sort()
		);
	});
});

describe('migrationSummary', () => {
	it('lists the added entries and a to-do for each pending entry', () => {
		const summary = migrationSummary({
			guide: '',
			added: [{ number: 1, heading: '`Alert`', text: '**Breaking**: a' }],
			pending: [
				{
					number: 2,
					heading: '`Alrt`',
					text: '**Breaking**: b',
					reason: 'why',
				},
			],
		});
		expect(summary).toContain('- #1 `Alert`: **Breaking**: a');
		expect(summary).toContain(
			'### Migration entries to add by hand before merging'
		);
		expect(summary).toContain('- [ ] #2 `Alrt`: **Breaking**: b (why)');
		expect(migrationSummary({ guide: '', added: [], pending: [] })).toBe('');
	});
});
