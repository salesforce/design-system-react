/*
 * Each `site-stories` entry in a component.json names an example file. The
 * docs tooling reads these paths, so a renamed or deleted example must update
 * its entry.
 */
import { describe, expect, it } from 'vitest';

const manifests = import.meta.glob('../*/component.json', {
	eager: true,
	import: 'default',
});
const files = new Set(
	Object.keys(import.meta.glob('../*/**/*.{js,jsx,ts,tsx}'))
);

describe('component.json site-stories', () => {
	it('finds the component.json files', () => {
		expect(Object.keys(manifests).length).toBeGreaterThan(40);
	});

	it.each(Object.entries(manifests))(
		'%s names example files that exist',
		(manifest, json) => {
			const dir = manifest.replace(/\/component\.json$/, '');
			const missing = (json['site-stories'] ?? [])
				.map((story) => (typeof story === 'string' ? story : story.path))
				.filter((path) => !files.has(`${dir}${path}`));
			expect(missing).toEqual([]);
		}
	);
});
