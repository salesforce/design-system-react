import { useState } from 'react';
import Tree, {
	type TreeNode,
} from '@salesforce/design-system-react/components/tree';
import Search from '@salesforce/design-system-react/components/input/search';

type TreeNodeId = TreeNode['id'];

// A branch holds its child nodes in `nodes`.
const sampleNodes: TreeNode[] = [
	{
		id: 1,
		label: 'Grains',
		type: 'item',
	},
	{
		id: 2,
		label: 'Fruits',
		type: 'branch',
		nodes: [
			{
				id: 4,
				label: 'Ground Fruits',
				type: 'branch',
				assistiveText: 'Ground Fruits',
				nodes: [
					{
						id: 12,
						label: 'Watermelon',
						type: 'item',
					},
					{
						id: 13,
						label: 'Canteloupe',
						type: 'item',
					},
					{
						id: 14,
						label: 'Strawberries',
						type: 'item',
					},
				],
			},
			{
				id: 5,
				label: 'Tree Fruits',
				type: 'branch',
				nodes: [
					{
						id: 15,
						label: 'Peaches',
						type: 'item',
					},
					{
						id: 16,
						label: 'Pears',
						type: 'item',
					},
					{
						id: 17,
						label: 'Citrus',
						type: 'branch',
						nodes: [
							{
								id: 20,
								label: 'Orange',
								type: 'item',
							},
							{
								id: 21,
								label: 'Grapefruit',
								type: 'item',
							},
							{
								id: 22,
								label: 'Lemon',
								type: 'item',
							},
							{
								id: 23,
								label: 'Lime',
								type: 'item',
							},
						],
					},
					{
						id: 18,
						label: 'Apples',
						type: 'branch',
						nodes: [
							{
								id: 24,
								label: 'Granny Smith',
								type: 'item',
							},
							{
								id: 25,
								label: 'Pinklady',
								type: 'item',
							},
							{
								id: 26,
								label: 'Rotten',
								type: 'item',
							},
							{
								id: 27,
								label: 'Jonathan',
								type: 'item',
							},
						],
					},
					{
						id: 19,
						label: 'Cherries',
						type: 'branch',
						nodes: [
							{
								id: 28,
								label: 'Balaton',
								type: 'item',
							},
							{
								id: 29,
								label: 'Erdi Botermo',
								type: 'item',
							},
							{
								id: 30,
								label: 'Montmorency',
								type: 'item',
							},
							{
								id: 31,
								label: 'Queen Ann',
								type: 'item',
							},
							{
								id: 32,
								label: 'Ulster',
								type: 'item',
							},
							{
								id: 33,
								label: 'Viva',
								type: 'item',
							},
						],
					},
					{
						id: 6,
						label: 'Raspberries',
						type: 'item',
					},
				],
			},
		],
	},
	{
		id: 3,
		label: 'Nuts',
		type: 'branch',
		nodes: [
			{
				id: 8,
				label: 'Almonds',
				type: 'item',
			},
			{
				id: 9,
				label: 'Cashews',
				type: 'item',
			},
			{
				id: 10,
				label: 'Pecans',
				type: 'item',
			},
			{
				id: 11,
				label: 'Walnuts',
				type: 'item',
			},
		],
	},
	{
		id: 7,
		label: 'Empty folder',
		type: 'branch',
	},
];

interface DefaultProps {
	/** The root nodes. Defaults to the sample foods. */
	nodes?: TreeNode[];
	/** Branches that start expanded. */
	initialExpandedIds?: TreeNodeId[];
	/** Nodes that start selected. */
	initialSelectedIds?: TreeNodeId[];
	/** Select items only: a click on a branch expands or collapses it. */
	noBranchSelection?: boolean;
	/** Allow more than one selected node. */
	multipleSelection?: boolean;
	/** Add a search field that highlights matching nodes. */
	searchable?: boolean;
	/** Hide the visible heading and use `assistiveText.heading` instead. */
	assistiveText?: { heading: string };
	/** Styles for the list, such as a fixed height with scrolling. */
	styleList?: React.CSSProperties;
}

// Tree never modifies `nodes`. Selection (`selectedIds`) and expansion
// (`expandedIds`) are state of their own, so the node data can stay as it is.
const Default = ({
	nodes = sampleNodes,
	initialExpandedIds = [],
	initialSelectedIds = [],
	noBranchSelection,
	multipleSelection,
	searchable,
	assistiveText,
	styleList,
}: DefaultProps) => {
	const [expandedIds, setExpandedIds] =
		useState<TreeNodeId[]>(initialExpandedIds);
	const [selectedIds, setSelectedIds] =
		useState<TreeNodeId[]>(initialSelectedIds);
	const [searchTerm, setSearchTerm] = useState<string | undefined>(
		searchable ? 'fruit' : undefined
	);

	return (
		<div>
			{searchable ? (
				<div>
					<Search
						assistiveText={{ label: 'Search Tree' }}
						id="example-search"
						value={searchTerm}
						onChange={(event, data) => setSearchTerm(data.value)}
					/>
					<br />
				</div>
			) : null}
			<Tree
				{...(assistiveText
					? { assistiveText }
					: { labels: { heading: 'Miscellaneous Foods' } })}
				id="example-tree"
				nodes={nodes}
				styleList={styleList}
				selectedIds={selectedIds}
				expandedIds={expandedIds}
				// `data.expandedIds` is the requested set of expanded branches.
				onRequestToggle={(event, data) => setExpandedIds(data.expandedIds)}
				onSelect={(event, data) => {
					if (noBranchSelection && data.node.type === 'branch') {
						// Turn a click on a branch into an expand or collapse request. This
						// is not in SLDS, and suits a tree where only items are selected.
						const id = data.node.id;
						setExpandedIds((current) =>
							current.includes(id)
								? current.filter((expandedId) => expandedId !== id)
								: [...current, id]
						);
					} else if (multipleSelection) {
						// `data.selectedIds` is the requested selection.
						setSelectedIds(data.selectedIds);
					} else {
						// Only the node just selected, or nothing if it was deselected.
						setSelectedIds(data.isSelected ? [data.node.id] : []);
					}
				}}
				searchTerm={searchTerm}
			/>
		</div>
	);
};

export default Default;
