/*
 * Prop warnings link a component's Storybook docs page, built from its
 * `component.json` `classKey` (`utilities/get-component-doc.js`). This checks
 * that every link matches the id Storybook gives the page.
 */
import { existsSync, readdirSync, readFileSync } from 'fs';
import { join } from 'path';
import { fileURLToPath } from 'url';
import { toId } from 'storybook/internal/csf';
import { describe, expect, it } from 'vitest';

import getComponentDocFn, {
	DOCS_SITE,
	storybookDocsUrl,
} from '../../utilities/get-component-doc.js';

const root = fileURLToPath(new URL('../..', import.meta.url));
const components = join(root, 'components');

const withStories = readdirSync(components).flatMap((dir) => {
	const json = join(components, dir, 'component.json');
	const docs = join(components, dir, '__docs__');
	if (!existsSync(json) || !existsSync(docs)) return [];
	const titles = readdirSync(docs)
		.filter((name) => /\.stories\.(jsx|tsx)$/.test(name))
		.map(
			(name) =>
				readFileSync(join(docs, name), 'utf8').match(
					/^\ttitle: '([^']+)'/m
				)?.[1]
		);
	return [
		{ dir, classKey: JSON.parse(readFileSync(json, 'utf8')).classKey, titles },
	];
});

describe('Storybook doc links in prop warnings', () => {
	it('uses the package homepage as the docs site', () => {
		const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
		expect(DOCS_SITE).toBe(pkg.homepage);
	});

	it.each(withStories.map((component) => [component.dir, component]))(
		'%s: links the Storybook docs page of Components/<classKey>',
		(_dir, { classKey, titles }) => {
			const title = `Components/${classKey}`;
			expect(titles).toContain(title);
			expect(storybookDocsUrl(classKey)).toBe(
				`${DOCS_SITE}?path=/docs/${toId(title, 'Docs')}`
			);
		}
	);

	it('links the site root when the component has no classKey', () => {
		expect(getComponentDocFn({})('value')).toBe(
			`See the documentation: ${DOCS_SITE}`
		);
	});
});
