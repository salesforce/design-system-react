/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import React, { useContext } from 'react';
import classNames from 'classnames';
import isFunction from 'lodash.isfunction';

import Dropdown from '../../menu-dropdown';
import type { MenuDropdownBaseProps } from '../../menu-dropdown/menu-dropdown';

import EventUtil from '../../../utilities/event';

import InteractiveElement from '../interactive-element';
import CellContext from './cell-context';
import TableContext from './table-context';
import useContextHelper from './context-helper';

import { SIMPLE_DATA_TABLE_ROW_ACTIONS } from '../../../utilities/constants';
import type {
	SimpleDataTableItem,
	SimpleDataTableRowActionsConfig,
} from '../types';

/* eslint-disable @typescript-eslint/no-explicit-any */
const InteractiveDropdown: React.ComponentType<any> =
	InteractiveElement(Dropdown);
/* eslint-enable @typescript-eslint/no-explicit-any */

/** Props the table row adds to the table's `rowActions`. */
interface RowActionsInjectedProps<T extends SimpleDataTableItem> {
	/** HTML ID for the actions menu, unique per row */
	id?: string;
	/** The row's item */
	item?: T;
	/** Fixed layout mode */
	fixedLayout?: boolean;
}

/**
 * Used internally: renders the table's `rowActions` menu in each row.
 */
const SimpleDataTableRowActions = <T extends SimpleDataTableItem>({
	assistiveText = { icon: 'Actions' },
	noHint = false,
	options = [],
	className,
	id,
	item,
	onAction,
	dropdown,
	fixedLayout,
}: SimpleDataTableRowActionsConfig<T> & RowActionsInjectedProps<T>) => {
	const tableContext = useContext(TableContext);
	const cellContext = useContext(CellContext);
	const { tabIndex, hasFocus, handleFocus, handleKeyDown } = useContextHelper(
		tableContext,
		cellContext,
		fixedLayout
	);

	const handleClick = (e: React.MouseEvent) => {
		EventUtil.trap(e);
	};

	const handleSelect: NonNullable<MenuDropdownBaseProps['onSelect']> = (
		event,
		data
	) => {
		// MenuDropdown always passes the keydown or click event
		if (isFunction(onAction) && item && event) {
			onAction(event, { item, option: data.option });
		}
		dropdown?.props.onSelect?.(event, data);
	};

	const defaultDropdownProps = {
		align: 'right',
		buttonClassName: 'slds-button_icon-x-small',
		buttonVariant: 'icon',
		iconCategory: 'utility',
		iconName: 'down',
		iconSize: 'small',
		iconVariant: 'border-filled',
		assistiveText,
		className,
		options,
		hint: !noHint,
		id,
	};

	const dropdownProps = {
		...defaultDropdownProps,
		...dropdown?.props,
		onSelect: handleSelect,
	};

	return (
		<td
			className={classNames({ 'slds-has-focus': hasFocus })}
			data-label="Actions"
			onClick={handleClick}
			style={{ ...cellContext.cornerStyle, width: '3.25rem' }}
			onFocus={handleFocus}
			onKeyDown={handleKeyDown}
			ref={(ref) => {
				if (ref && hasFocus) {
					ref.focus();
				}
			}}
			role={tableContext.isGrid ? 'gridcell' : undefined}
			tabIndex={tabIndex}
		>
			<InteractiveDropdown {...dropdownProps} />
		</td>
	);
};

SimpleDataTableRowActions.displayName = SIMPLE_DATA_TABLE_ROW_ACTIONS;

export default SimpleDataTableRowActions;
