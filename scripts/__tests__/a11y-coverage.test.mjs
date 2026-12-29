import {
	mkdirSync,
	mkdtempSync,
	readFileSync,
	rmSync,
	writeFileSync,
} from 'fs';
import { tmpdir } from 'os';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import {
	collect,
	COMMAND,
	generate,
	hasAxeCall,
	hasKeyboard,
	importedComponents,
	PAGE,
	render,
	sourceOpens,
} from '../a11y-coverage.ts';

const root = fileURLToPath(new URL('../..', import.meta.url));

describe('sourceOpens', () => {
	it.each([
		["import Dialog from '../utilities/dialog';"],
		["import Dropdown from '../menu-dropdown';"],
		["import Popover from '../popover';"],
		[
			"import FieldLevelHelpTooltip from '../tooltip/private/field-level-help-tooltip';",
		],
		["import Tooltip, { type TooltipAlign } from '../../tooltip';"],
		["import ReactModal from 'react-modal';"],
		['<button aria-expanded={isOpen} />'],
		["{ 'aria-expanded': ariaExpanded }"],
	])('is true for %s', (source) => {
		expect(sourceOpens([source])).toBe(true);
	});

	it.each([
		["import type { MenuDropdownProps } from '../menu-dropdown';"],
		["import Button from '../button';"],
		["'aria-expanded'?: boolean;"],
	])('is false for %s', (source) => {
		expect(sourceOpens([source])).toBe(false);
	});
});

describe('hasAxeCall and hasKeyboard', () => {
	it('finds a call to the axe helper', () => {
		expect(hasAxeCall('await expectNoAxeViolations();')).toBe(true);
		expect(hasAxeCall("import { expectNoAxeViolations } from './axe';")).toBe(
			false
		);
	});

	it.each([
		["await userEvent.keyboard('{Escape}');"],
		['await userEvent.tab();'],
		["fireEvent.keyDown(input, { key: 'ArrowDown' });"],
		['fireEvent.keyUp(input, { key: "Enter" });'],
	])('counts %s as a keyboard test', (test) => {
		expect(hasKeyboard(test)).toBe(true);
	});

	it('does not count typing text as a keyboard test', () => {
		expect(hasKeyboard("await userEvent.type(input, 'Acme');")).toBe(false);
	});
});

describe('importedComponents', () => {
	it('lists each component folder a shared test imports, once', () => {
		const test = [
			"import Combobox from '../combobox';",
			"import Group from '../panel/filtering/group';",
			"import List from '../panel/filtering/list';",
			"import IconSettings from '../icon-settings';",
			"import { render } from '@testing-library/react';",
		].join('\n');
		expect(importedComponents(test)).toEqual([
			'combobox',
			'panel',
			'icon-settings',
		]);
	});
});

describe('collect', () => {
	let dir;
	const write = (path, text) => {
		mkdirSync(dirname(join(dir, path)), { recursive: true });
		writeFileSync(join(dir, path), text);
	};

	beforeEach(() => {
		dir = mkdtempSync(join(tmpdir(), 'a11y-coverage-'));
		write(
			'components/menu/index.tsx',
			"import Dialog from '../utilities/dialog';"
		);
		write('components/menu/component.json', '{ "display-name": "Menus" }');
		write(
			'components/menu/__tests__/menu.browser.test.jsx',
			"await expectNoAxeViolations();\nawait userEvent.keyboard('{Escape}');"
		);
		write(
			'components/menu/__examples__/open.tsx',
			"import Modal from '../modal';"
		);
		write('components/card/index.tsx', "import Button from '../button';");
		// An axe call outside a browser test does not count.
		write(
			'components/card/__tests__/card.test.jsx',
			'await expectNoAxeViolations();'
		);
		write(
			'components/__tests__/focus.browser.test.jsx',
			"import Card from '../card';\nawait userEvent.tab();"
		);
		write('components/utilities/dialog/index.tsx', '');
		write(
			'docs/accessibility-screen-reader-checks.json',
			JSON.stringify({
				menu: {
					date: '2027-01-02',
					by: 'agent',
					screenReader: 'VoiceOver (macOS 26.7)',
					browser: 'Safari 26.7',
					result: 'pass',
					pr: 3500,
				},
			})
		);
	});

	afterEach(() => {
		rmSync(dir, { recursive: true, force: true });
	});

	it('builds one row for each component folder', () => {
		const rows = collect(dir);
		expect(rows.map((r) => r.name)).toEqual(['card', 'menu']);
		const [card, menu] = rows;
		expect(menu).toMatchObject({
			displayName: 'Menus',
			opens: true,
			axeFiles: ['components/menu/__tests__/menu.browser.test.jsx'],
			keyboardFiles: ['components/menu/__tests__/menu.browser.test.jsx'],
			check: { by: 'agent', result: 'pass' },
		});
		expect(card).toMatchObject({
			displayName: 'card',
			opens: false,
			axeFiles: [],
			keyboardFiles: ['components/__tests__/focus.browser.test.jsx'],
		});
		expect(card.check).toBeUndefined();
	});

	it('renders the summary, the gaps and the check records', () => {
		const rows = collect(dir);
		rows[0].opens = true;
		const page = render(rows);
		expect(page).toContain(
			'- 1 of the 2 that open or expand have an open-state axe test.'
		);
		expect(page).toContain('- Gaps: `card`.');
		expect(page).toContain(
			'Agent check 2027-01-02: pass (VoiceOver (macOS 26.7), Safari 26.7, [#3500]'
		);
		expect(page).toContain('| `card` | Yes | — |');
		expect(page).toContain(`run \`${COMMAND}\``);
	});

	it('names a person for a manual check', () => {
		const rows = collect(dir);
		rows[1].check = { ...rows[1].check, by: 'octocat', pr: undefined };
		expect(render(rows)).toContain(
			'Manual check (octocat) 2027-01-02: pass (VoiceOver (macOS 26.7), Safari 26.7) |'
		);
	});
});

describe(PAGE, () => {
	it('is up to date', async () => {
		const committed = readFileSync(join(root, PAGE), 'utf8');
		expect(
			committed === (await generate(root)),
			`${PAGE} is out of date. Run \`${COMMAND}\` and commit the result.`
		).toBe(true);
	});
});
