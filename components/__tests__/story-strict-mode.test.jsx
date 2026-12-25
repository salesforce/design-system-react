/*
 * Renders every story inside <StrictMode>, the way an app from the quick
 * start renders, and fails on the warnings React gives only in StrictMode:
 * UNSAFE_* lifecycles, findDOMNode, string refs and legacy context.
 *
 * The other suites do not render in StrictMode, so these warnings never
 * reached CI (SimpleDataTable's `UNSAFE_componentWillUpdate` is the example).
 * Other console output (deprecation warnings that a story shows on purpose,
 * react-modal's app element warning) is not checked here: the story snapshot
 * and component tests cover it.
 */
import { StrictMode } from 'react';
import { describe, it, expect, vi, beforeAll, afterAll } from 'vitest';
import { render } from '@testing-library/react';
import { composeStories } from '@storybook/react-vite';

const storyModules = import.meta.glob('../**/__docs__/*.stories.{jsx,tsx}', {
	eager: true,
});

const strictModeWarning =
	/in strict mode|UNSAFE_|findDOMNode|string ref|legacy context/i;

const componentName = (filePath) => {
	const match = filePath.match(/\/([^/]+)\.stories\.[jt]sx$/);
	return match ? match[1] : filePath;
};

describe('Stories in StrictMode', () => {
	// A client render runs mount effects, and some examples fetch on mount (the
	// IconSettings `onRequestIconPath` example loads a sprite). jsdom has no base
	// URL for those paths, so give them a request that never settles.
	beforeAll(() => {
		vi.stubGlobal('fetch', () => new Promise(() => {}));
	});
	afterAll(() => {
		vi.unstubAllGlobals();
	});

	for (const [filePath, storyModule] of Object.entries(storyModules)) {
		const stories = Object.entries(composeStories(storyModule));
		if (!stories.length) continue;

		describe(componentName(filePath), () => {
			for (const [storyName, Story] of stories) {
				it(`${storyName} gives no StrictMode warning`, () => {
					const spies = ['error', 'warn'].map((method) =>
						vi.spyOn(console, method).mockImplementation(() => {})
					);
					try {
						const { unmount } = render(
							<StrictMode>
								<Story />
							</StrictMode>
						);
						unmount();
						const messages = spies
							.flatMap((spy) => spy.mock.calls)
							.map((args) => args.map(String).join(' '))
							.filter((message) => strictModeWarning.test(message));
						expect(messages).toEqual([]);
					} finally {
						spies.forEach((spy) => spy.mockRestore());
					}
				});
			}
		});
	}
});
