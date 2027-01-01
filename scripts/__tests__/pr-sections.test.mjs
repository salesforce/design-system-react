import { describe, expect, it } from 'vitest';
import { parseBodySection } from '../pr-sections.ts';

const BODY = `### Additional description

- not in the section

### Migration

<!--
#### \`Template\`
- a template comment, ignored
-->

- before any subheading

#### \`Combobox\`

- **Breaking**: \`a\` → \`b\`
- **Deprecated**: \`c\` → \`d\`
  with more text

#### \`Button\`

- None

#### \`Combobox\`

- **Breaking**: \`e\` → \`f\`

### Changelog

- not in the section
`;

describe('parseBodySection', () => {
	it('reads the bullets under each subheading, in body order', () => {
		const section = parseBodySection(BODY, 'Migration');
		expect(section.found).toBe(true);
		expect(section.items).toEqual(['before any subheading']);
		expect([...section.groups]).toEqual([
			[
				'`Combobox`',
				[
					'**Breaking**: `a` → `b`',
					'**Deprecated**: `c` → `d`\n  with more text',
					'**Breaking**: `e` → `f`',
				],
			],
			['`Button`', []],
		]);
	});

	it('matches the section name in any case and at any level', () => {
		expect(parseBodySection('## migration\n\n- x', 'Migration').items).toEqual([
			'x',
		]);
	});

	it('stops at a heading of the same or a higher level', () => {
		const section = parseBodySection(
			'#### Roadmap\n\n- a\n\n### Next\n\n- b',
			'Roadmap'
		);
		expect(section.items).toEqual(['a']);
	});

	it('stops at a horizontal rule', () => {
		expect(
			parseBodySection('### Roadmap\n\n- a\n\n---\n\n- b', 'Roadmap').items
		).toEqual(['a']);
	});

	it('reads CRLF bodies', () => {
		expect(
			parseBodySection('### Roadmap\r\n\r\n- a\r\n', 'Roadmap').items
		).toEqual(['a']);
	});

	it('ignores a section heading inside a comment', () => {
		const section = parseBodySection(
			'<!--\n### Migration\n- x\n-->\n',
			'Migration'
		);
		expect(section.found).toBe(false);
	});

	it('reports no section when the body has no heading with the name', () => {
		const section = parseBodySection('### Changelog\n\n- x', 'Migration');
		expect(section).toEqual({ found: false, items: [], groups: new Map() });
	});
});
