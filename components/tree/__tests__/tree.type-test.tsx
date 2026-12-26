/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// Type-level regression tests, checked by `npm run typecheck`. Each
// `@ts-expect-error` fails the build if the line below it stops erroring.

import Tree from '../index';
import type { TreeNode, TreeScrollData } from '../index';

const nodes: TreeNode[] = [
	{ id: 'a', label: 'A', type: 'branch', nodes: [] },
	{ id: 'b', label: 'B', type: 'item' },
];

export const visibleHeading = (
	<Tree
		id="t"
		nodes={nodes}
		selectedIds={[]}
		onSelect={() => {}}
		labels={{ heading: 'Tree' }}
	/>
);

export const hiddenHeading = (
	<Tree
		id="t"
		nodes={nodes}
		selectedIds={[]}
		onSelect={() => {}}
		assistiveText={{ heading: 'Tree' }}
	/>
);

export const bothHeadings = (
	// @ts-expect-error a heading is visible or hidden, not both
	<Tree
		id="t"
		nodes={nodes}
		selectedIds={[]}
		onSelect={() => {}}
		labels={{ heading: 'Tree' }}
		assistiveText={{ heading: 'Tree' }}
	/>
);

// @ts-expect-error an item cannot contain nodes
export const itemWithNodes: TreeNode = {
	id: 'c',
	label: 'C',
	type: 'item',
	nodes: [],
};

export const unknownType: TreeNode = {
	id: 'd',
	label: 'D',
	// @ts-expect-error `type` is `branch` or `item`
	type: 'leaf',
};

// @ts-expect-error 11.0.0 removed `TreeSelectData`; use `TreeNodeSelectData`
import type { TreeSelectData } from '../index';
// @ts-expect-error 11.0.0 removed `TreeExpandData`; use `TreeRequestToggleData`
import type { TreeExpandData } from '../index';
// @ts-expect-error 11.0.0 removed `TreeSelectHandler`; use `TreeNodeSelectHandler`
import type { TreeSelectHandler } from '../index';
// @ts-expect-error 11.0.0 removed `TreeExpandHandler`; use `TreeRequestToggleHandler`
import type { TreeExpandHandler } from '../index';

export type RemovedTreeTypes = [
	TreeSelectData,
	TreeExpandData,
	TreeSelectHandler,
	TreeExpandHandler,
];

export const removedOnClick = (
	<Tree
		id="t"
		nodes={nodes}
		selectedIds={[]}
		onSelect={() => {}}
		labels={{ heading: 'Tree' }}
		// @ts-expect-error 11.0.0 removed `onClick`; use `onSelect`
		onClick={() => {}}
	/>
);

export const removedOnExpandClick = (
	<Tree
		id="t"
		nodes={nodes}
		selectedIds={[]}
		onSelect={() => {}}
		labels={{ heading: 'Tree' }}
		// @ts-expect-error 11.0.0 removed `onExpandClick`; use `onRequestToggle`
		onExpandClick={() => {}}
	/>
);

export const removedListClassName = (
	<Tree
		id="t"
		nodes={nodes}
		selectedIds={[]}
		onSelect={() => {}}
		labels={{ heading: 'Tree' }}
		// @ts-expect-error 11.0.0 removed `listClassName`; use `classNameList`
		listClassName="list"
	/>
);

export const removedListStyle = (
	<Tree
		id="t"
		nodes={nodes}
		selectedIds={[]}
		onSelect={() => {}}
		labels={{ heading: 'Tree' }}
		// @ts-expect-error 11.0.0 removed `listStyle`; use `styleList`
		listStyle={{}}
	/>
);

export const removedHeading = (
	// @ts-expect-error 11.0.0 removed `heading`; use `labels.heading`
	<Tree id="t" nodes={nodes} selectedIds={[]} onSelect={() => {}} heading="T" />
);

export const removedAssistiveLabel = (
	<Tree
		id="t"
		nodes={nodes}
		selectedIds={[]}
		onSelect={() => {}}
		// @ts-expect-error 11.0.0 removed `assistiveText.label`; use `assistiveText.heading`
		assistiveText={{ label: 'Tree' }}
	/>
);

export const missingSelectedIds = (
	// @ts-expect-error `selectedIds` is required: Tree no longer reads `node.selected`
	<Tree id="t" nodes={nodes} onSelect={() => {}} labels={{ heading: 'Tree' }} />
);

export const removedSelected: TreeNode = {
	id: 'e',
	label: 'E',
	type: 'item',
	// @ts-expect-error 11.0.0 removed `node.selected`; use `selectedIds`
	selected: true,
};

export const removedExpanded: TreeNode = {
	id: 'f',
	label: 'F',
	type: 'branch',
	// @ts-expect-error 11.0.0 removed `node.expanded`; use `expandedIds`
	expanded: true,
};

export const removedPercentage: TreeScrollData = {
	ratio: 0.5,
	// @ts-expect-error 11.0.0 removed `percentage`; use `ratio`
	percentage: 50,
};
