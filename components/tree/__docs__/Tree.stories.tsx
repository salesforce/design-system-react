import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import IconSettings from '../../icon-settings';
import Tree from '../index';
import type { TreeBranchNode, TreeItemNode, TreeNode } from '../types';
import { recipeParameters } from '../../../.storybook/recipe';
import sampleNodesDynamicHashMap from './dynamic-hashmap';
import DefaultExample from '../__examples__/default-tree';
import defaultSource from '../__examples__/default-tree?raw';

// Decorators are typed constants: an inline one makes `satisfies Meta` infer
// `never` for union props.
const paddingDecorator: Decorator = (Story) => (
	<div className="slds-p-around_medium">
		<IconSettings iconPath="/assets/icons">
			<Story />
		</IconSettings>
	</div>
);

// The sample data is a hashmap whose branches list their child ids. Resolve
// the ids into the nested nodes that Tree takes.
type HashMapNode =
	(Omit<TreeBranchNode, 'nodes'> & { nodes?: number[] }) | TreeItemNode;

const resolveNodes = (
	hashmap: Record<string | number, HashMapNode>,
	ids: number[] | undefined
): TreeNode[] =>
	(ids ?? []).map((id): TreeNode => {
		const node = hashmap[id];
		return node.type === 'branch'
			? { ...node, nodes: resolveNodes(hashmap, node.nodes) }
			: node;
	});

const rootNodes = (hashmap: Record<string | number, HashMapNode>) =>
	resolveNodes(hashmap, hashmap[0].nodes as number[]);

// Each story keeps the tree's selection and expansion in state, so every story
// is a recipe that renders the default example with its own props.
const meta = {
	title: 'Components/Tree',
	// The sidebar shows a Controls icon; recipe stories swap it for a code icon.
	tags: ['controls'],
	component: Tree,
	decorators: [paddingDecorator],
	parameters: {
		docs: {
			description: {
				component:
					'A tree is a visualization of a structure hierarchy. A branch can be expanded or collapsed. Selection is controlled through `selectedIds`; expansion is controlled through `expandedIds` or managed by the tree from `defaultExpandedIds`.',
			},
		},
	},
} satisfies Meta<typeof Tree>;

export default meta;

type Story = StoryObj<typeof Tree>;

export const Base: Story = {
	render: () => <DefaultExample />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(defaultSource),
};

export const BaseWithStencil: Story = {
	name: 'Base with stencil',
	render: () => (
		<DefaultExample
			nodes={rootNodes(sampleNodesDynamicHashMap.loading.nodes)}
			initialExpandedIds={sampleNodesDynamicHashMap.loading.expandedIds}
		/>
	),
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(defaultSource),
};

export const InitialExpandedSelected: Story = {
	name: 'Initial Expanded/Selected',
	render: () => (
		<DefaultExample
			initialExpandedIds={
				sampleNodesDynamicHashMap.initialExpandedSelected.expandedIds
			}
			initialSelectedIds={
				sampleNodesDynamicHashMap.initialExpandedSelected.selectedIds
			}
		/>
	),
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(defaultSource),
};

export const NoBranchSelect: Story = {
	render: () => <DefaultExample noBranchSelection />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(defaultSource),
};

export const MultipleSelection: Story = {
	render: () => <DefaultExample multipleSelection />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(defaultSource),
};

export const AssistiveHeading: Story = {
	render: () => (
		<DefaultExample assistiveText={{ heading: 'Miscellaneous Foods' }} />
	),
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(defaultSource),
};

export const OverflowHidden: Story = {
	render: () => (
		<DefaultExample
			styleList={{
				height: '300px',
				overflowY: 'auto',
			}}
			nodes={rootNodes(sampleNodesDynamicHashMap.large)}
		/>
	),
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(defaultSource),
};

export const LargeDataset: Story = {
	name: 'Large dataset (300+)',
	render: () => (
		<DefaultExample nodes={rootNodes(sampleNodesDynamicHashMap.large)} />
	),
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(defaultSource),
};

export const HighlightedSearch: Story = {
	render: () => <DefaultExample searchable />,
	tags: ['!controls', 'recipe'],
	parameters: recipeParameters(defaultSource),
};
