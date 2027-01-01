/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// # List Component

// ## Dependencies

// ### React
import React from 'react';

// ### classNames
import classNames from 'classnames';

// ## Children
import ListItem from './item';
import type { ListItemProps, MenuListProps } from '../../../menu-list/types';

// ## Constants
import { LIST } from '../../../../utilities/constants';

/**
 * Component description.
 */
class List extends React.Component<MenuListProps> {
	static displayName = LIST;

	static defaultProps: Partial<MenuListProps> = {
		length: '5',
		options: [],
		selectedIndex: -1,
	};

	render() {
		let lengthClassName;

		if (this.props.length) {
			lengthClassName = `slds-dropdown_length-${this.props.length}`;
		}

		return (
			<ul
				aria-labelledby={this.props.triggerId}
				className={classNames(
					'dropdown__list',
					lengthClassName,
					this.props.className
				)}
				role="menu"
			>
				{(this.props.options ?? []).map((option, index) => {
					const id = this.props.getListItemId?.(index) ?? `${index}`;
					const isSingleSelected = index === this.props.selectedIndex;
					const isMultipleSelected =
						!!this.props.selectedIndices &&
						this.props.selectedIndices.indexOf(index) !== -1;
					return (
						<ListItem
							{...(option as Partial<ListItemProps>)}
							aria-disabled={option.disabled}
							// show checkmark
							checkmark={
								this.props.checkmark && (isSingleSelected || isMultipleSelected)
							}
							// show checkmark OR invisible placeholder icon
							isCheckmarkVariant={this.props.checkmark}
							data={option}
							id={id}
							index={index}
							isSelected={isSingleSelected || isMultipleSelected}
							key={`${id}-${option.value}`}
							labelRenderer={this.props.itemRenderer}
							renderLabel={this.props.renderItemLabel}
							onSelect={this.props.onSelect ?? (() => {})}
							nodeRef={(listItem) => this.props.itemRefs?.(listItem, index)}
							tooltipTemplate={this.props.tooltipMenuItem}
						/>
					);
				})}
			</ul>
		);
	}
}

export default List;
