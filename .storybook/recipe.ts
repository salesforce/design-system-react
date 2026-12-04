/**
 * Story parameters for a recipe: a story that renders an `__examples__` file.
 * "Show code" shows the whole file (imported with `?raw`), so it is the same
 * code that runs in the story, that `tsc` checks and that the LLM docs show.
 *
 * ```tsx
 * import ControlledColor from '../__examples__/controlled-color';
 * import controlledColorSource from '../__examples__/controlled-color?raw';
 *
 * export const Controlled: Story = {
 * 	render: () => <ControlledColor />,
 * 	parameters: recipeParameters(controlledColorSource),
 * };
 * ```
 */
export const recipeParameters = (code: string) => ({
	docs: { source: { code, language: 'tsx' } },
	// A recipe renders its own state, so args do not reach it: no Controls tab.
	controls: { disable: true },
});
