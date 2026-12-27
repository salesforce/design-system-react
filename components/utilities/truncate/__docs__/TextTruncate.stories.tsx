import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import TextTruncate from '../index';
import { recipeParameters } from '../../../../.storybook/recipe';
import TwoLinesExample from '../__examples__/two-lines';
import twoLinesSource from '../__examples__/two-lines?raw';
import ByLengthExample from '../__examples__/by-length';
import byLengthSource from '../__examples__/by-length?raw';

// Decorators are typed constants: an inline one makes `satisfies Meta` infer
// `never` for union props.
const widthDecorator: Decorator = (Story) => (
	<div style={{ width: '16rem' }}>
		<Story />
	</div>
);

/**
 * `TextTruncate` cuts `text` to fit the width of its container in `line`
 * lines. It is a utility, not an SLDS blueprint. It measures the text with a
 * canvas, so it shows nothing until it is mounted in a document that has
 * layout.
 */
const meta = {
	title: 'Utilities/TextTruncate',
	// The sidebar shows a Controls icon; recipe stories swap it for a code icon.
	tags: ['controls'],
	component: TextTruncate,
	decorators: [widthDecorator],
	argTypes: {
		textTruncateChild: { control: false },
		wrapper: { control: false },
	},
} satisfies Meta<typeof TextTruncate>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * One line, cut with `…`.
 */
export const Default: Story = {
	args: {
		text: 'Cloud Kicks makes custom sneakers. Each pair is made to order, so a shipment can take up to three weeks to arrive.',
	},
};

/**
 * Two lines, with a "More" link after the cut text.
 */
export const TwoLines: Story = {
	tags: ['!controls', 'recipe'],
	render: () => <TwoLinesExample />,
	parameters: recipeParameters(twoLinesSource),
};

/**
 * `truncateByLength` cuts a string by its length, not by its layout.
 */
export const ByLength: Story = {
	tags: ['!controls', 'recipe'],
	render: () => <ByLengthExample />,
	parameters: recipeParameters(byLengthSource),
};
