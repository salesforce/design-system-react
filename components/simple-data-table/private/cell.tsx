/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import React, { useContext, ReactNode } from 'react';
import classNames from 'classnames';

import CellContext from './cell-context';
import TableContext from './table-context';
import useContextHelper from './context-helper';

import { SIMPLE_DATA_TABLE_CELL } from '../../../utilities/constants';

/** Props of the cell element that the row renders for each column. */
export interface SimpleDataTableCellProps {
	/** The contents of the cell */
	children?: ReactNode;
	/** Class names to be added to the cell */
	className?: string | string[] | Record<string, boolean>;
	/** Set by `SimpleDataTable` from its own `fixedLayout`. Set `fixedLayout` on the table, not here. */
	fixedLayout?: boolean;
	/** The primary column for a row. This is almost always the first column. */
	primaryColumn?: boolean;
	/** Shows on hover. Useful for truncated cells. */
	title?: string;
	/** Width of column. Required for advanced/fixed layout tables. */
	width?: string;
	/** Data label for stacked layout */
	label?: string;
	/** Header ID for accessibility */
	headerId?: string;
}

/**
 * Used internally: the `td` (or `th` for a primary column) of one cell, with
 * the keyboard-navigation focus handling.
 */
const SimpleDataTableCell: React.FC<SimpleDataTableCellProps> = (props) => {
	const tableContext = useContext(TableContext);
	const cellContext = useContext(CellContext);
	const { tabIndex, hasFocus, handleFocus, handleKeyDown } = useContextHelper(
		tableContext,
		cellContext,
		props.fixedLayout
	);

	const childText = React.isValidElement<{ children?: unknown }>(props.children)
		? props.children.props.children
		: props.children;

	const contents = (
		<div
			className={classNames({
				'slds-truncate': props.fixedLayout,
			})}
			title={
				props.title || (typeof childText === 'string' ? childText : undefined)
			}
		>
			{props.children}
		</div>
	);

	const className = classNames(props.className, {
		'slds-has-focus': hasFocus,
	});

	const style =
		props.width || cellContext.cornerStyle
			? { ...cellContext.cornerStyle, width: props.width }
			: undefined;

	const ref = (node: HTMLTableCellElement | null) => {
		if (node && hasFocus) {
			node.focus();
		}
	};

	if (props.primaryColumn) {
		return (
			<th
				className={className}
				ref={ref}
				data-label={props.label}
				role={tableContext.isGrid ? 'gridcell' : undefined}
				tabIndex={tabIndex}
				style={style}
				onFocus={handleFocus}
				onKeyDown={handleKeyDown}
			>
				{contents}
			</th>
		);
	}

	return (
		<td
			className={className}
			data-label={props.label}
			onFocus={handleFocus}
			onKeyDown={handleKeyDown}
			ref={ref}
			role={tableContext.isGrid ? 'gridcell' : undefined}
			style={style}
			tabIndex={tabIndex}
			headers={props.headerId}
		>
			{contents}
		</td>
	);
};

SimpleDataTableCell.displayName = SIMPLE_DATA_TABLE_CELL;

export default SimpleDataTableCell;
