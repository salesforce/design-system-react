/**
 * Type definitions for Tree component
 */

import { ReactNode } from 'react';

/** A node's `id`, as used in `selectedIds` and `expandedIds` */
export type TreeNodeId = string | number;

interface TreeNodeBase {
	/** Unique identifier for the node. Matched against `selectedIds` and `expandedIds`. */
	id: TreeNodeId;
	/** Display text or content for the node */
	label: ReactNode | string;
	/** Assistive text for screen readers (useful when label is not a string) */
	assistiveText?: string;
}

/** An expandable folder node that can contain child nodes */
export interface TreeBranchNode extends TreeNodeBase {
	type: 'branch';
	/** Whether the branch is loading its child nodes */
	loading?: boolean;
	/** Child nodes */
	nodes?: TreeNode[];
}

/** A leaf node. Items cannot be expanded or contain child nodes. */
export interface TreeItemNode extends TreeNodeBase {
	type: 'item';
	loading?: never;
	nodes?: never;
}

export type TreeNode = TreeBranchNode | TreeItemNode;

export interface FlattenedNode {
	node: TreeNode;
	treeIndex: string;
}

export interface TreeAssistiveText {
	/** Heading for users of assistive technology. Use instead of `labels.heading` to hide the heading visually. */
	heading?: string;
}

export interface TreeLabels {
	/** Visible tree heading that describes its contents */
	heading?: ReactNode;
}

/**
 * Data passed to `onSelect` when a node is selected or deselected.
 */
export interface TreeNodeSelectData {
	/** The node whose selection is being requested */
	node: TreeNode;
	/** The requested selection state of `node` (`true` to select, `false` to deselect) */
	isSelected: boolean;
	/**
	 * The requested selection: the current selection with `node` added or removed on click and
	 * Enter, or only `node` on keyboard navigation (Up/Down arrows, Right arrow into a branch,
	 * Left arrow to the parent). Pass it back as `selectedIds` for multiple selection; for single
	 * selection use `isSelected ? [node.id] : []`.
	 */
	selectedIds: TreeNodeId[];
}

/**
 * Data passed to `onRequestToggle` when a branch is asked to expand or collapse.
 */
export interface TreeRequestToggleData {
	/** The branch node whose expansion is being requested */
	node: TreeNode;
	/** The requested expansion state of `node` (`true` to expand, `false` to collapse) */
	isExpanded: boolean;
	/** The requested set of expanded branches: the current one with `node` added or removed */
	expandedIds: TreeNodeId[];
}

export interface TreeScrollData {
	/** How far the list is scrolled, from `0` (top) to `1` (bottom). `0` when the list is not scrollable. */
	ratio: number;
}

export type TreeNodeSelectHandler = (
	event: React.SyntheticEvent,
	data: TreeNodeSelectData
) => void;

export type TreeRequestToggleHandler = (
	event: React.SyntheticEvent,
	data: TreeRequestToggleData
) => void;

export type TreeScrollHandler = (
	event: React.UIEvent<HTMLUListElement>,
	data: TreeScrollData
) => void;
