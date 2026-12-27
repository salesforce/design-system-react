import type { Meta, StoryObj } from '@storybook/react-vite';
import Highlighter from '../index';
import { recipeParameters } from '../../../../.storybook/recipe';
import RegExpSearchExample from '../__examples__/regexp-search';
import regExpSearchSource from '../__examples__/regexp-search?raw';

/**
 * `Highlighter` marks each match of `search` in its text with `<mark>`. It is
 * a utility, not an SLDS blueprint.
 */
const meta = {
	title: 'Utilities/Highlighter',
	// The sidebar shows a Controls icon; recipe stories swap it for a code icon.
	tags: ['controls'],
	component: Highlighter,
	argTypes: {
		children: { control: 'text' },
		search: { control: 'text' },
	},
} satisfies Meta<typeof Highlighter>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * A string search matches literally and ignores case.
 */
export const Default: Story = {
	args: {
		children: 'Apples, applications and the apparel app',
		search: 'app',
	},
};

/**
 * With no `search`, the text shows with no marks.
 */
export const NoSearch: Story = {
	args: {
		children: 'Apples, applications and the apparel app',
	},
};

/**
 * A RegExp search keeps its own flags.
 */
export const RegExpSearch: Story = {
	tags: ['!controls', 'recipe'],
	render: () => <RegExpSearchExample />,
	parameters: recipeParameters(regExpSearchSource),
};
