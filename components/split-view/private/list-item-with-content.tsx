/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

/* eslint-disable class-methods-use-this */

import React, {
	Component,
	type ComponentType,
	type ReactNode,
	type Ref,
} from 'react';
import classNames from 'classnames';

export const DISPLAY_NAME = 'SLDSSplitViewListItemWithContent';

export interface SplitViewListItemAssistiveText {
	/** The unread indicator. */
	unreadItem?: string;
}

export interface SplitViewListItemEventData<I = unknown> {
	item: I;
	isSelected: boolean;
	isUnread?: boolean;
}

export interface SplitViewListItemEvents<I = unknown> {
	/** Called when the item is clicked. */
	onClick: (
		event: React.MouseEvent,
		data: SplitViewListItemEventData<I>
	) => void;
}

export interface ListItemWithContentProps<I = unknown> {
	/**
	 * **Assistive text for accessibility**
	 * * `unreadItem`: The unread indicator.
	 */
	assistiveText?: SplitViewListItemAssistiveText;
	/**
	 * Item to be displayed
	 */
	item: I;
	/**
	 * Allows multiple item to be selection
	 */
	multiple?: boolean;
	/**
	 * Shows the item as `focused`.
	 */
	isFocused: boolean;
	/**
	 * Shows the item as `selected`.
	 */
	isSelected: boolean;
	/**
	 * Shows the item as `unread`.
	 */
	isUnread?: boolean;
	/**
	 * **Event Callbacks**
	 * * `onClick`: Called when the item is clicked.
	 * * * Event
	 * * * Meta data
	 * * * * `item`: The original item.
	 * * * * `isSelected`: Is the item selected.
	 * * * * `isUnread`: Is the item unread.
	 */
	events?: SplitViewListItemEvents<I>;
	/**
	 * Reference to the list item component
	 */
	listItemRef?: Ref<HTMLAnchorElement>;
	/**
	 * Called to render the item content. Takes precedence over the wrapped component.
	 */
	renderContent?: (data: {
		isFocused: boolean;
		isSelected: boolean;
		isUnread: boolean;
		item: I;
	}) => ReactNode;
}

const defaultProps: Partial<ListItemWithContentProps> = {
	assistiveText: {
		unreadItem: 'Unread Item',
	},
};

/**
 * HOC that wraps the list item content with selection and unread functionality.
 * @param ListItemContent {node} A React component
 * @returns {ListItemWithContent} A React component
 */
const listItemWithContent = <I,>(
	ListItemContent: ComponentType<{ item: I }>
) => {
	class ListItemWithContent extends Component<ListItemWithContentProps<I>> {
		static displayName = `${DISPLAY_NAME}(${
			ListItemContent.displayName || ListItemContent.name || 'Component'
		})`;

		static defaultProps = defaultProps;

		onClick = (event: React.MouseEvent) => {
			event.preventDefault();

			this.props.events?.onClick(event, {
				item: this.props.item,
				isSelected: this.props.isSelected,
				isUnread: this.props.isUnread,
			});
		};

		unread() {
			return this.props.isUnread ? (
				<abbr
					className="slds-indicator_unread"
					title={this.props.assistiveText?.unreadItem}
					aria-label={this.props.assistiveText?.unreadItem}
				>
					{/* eslint-disable-next-line react/jsx-curly-brace-presence */}
					<span className="slds-assistive-text">{'●'}</span>
				</abbr>
			) : null;
		}

		render() {
			return (
				<li
					className={classNames('slds-split-view__list-item', {
						'slds-is-unread': this.props.isUnread,
					})}
					role="presentation"
				>
					{/* eslint-disable-next-line jsx-a11y/anchor-is-valid -- SLDS split view list item markup; keyboard handled by the listbox */}
					<a
						className="slds-split-view__list-item-action slds-grow slds-has-flexi-truncate"
						role="option"
						ref={this.props.listItemRef}
						aria-selected={
							this.props.multiple
								? !!this.props.isSelected
								: this.props.isSelected
						}
						tabIndex={this.props.isFocused ? 0 : -1}
						href="#"
						onClick={this.onClick}
					>
						{this.unread()}
						{this.props.renderContent ? (
							this.props.renderContent({
								isFocused: this.props.isFocused,
								isSelected: this.props.isSelected,
								isUnread: Boolean(this.props.isUnread),
								item: this.props.item,
							})
						) : (
							<ListItemContent {...this.props} />
						)}
					</a>
				</li>
			);
		}
	}

	return ListItemWithContent;
};

export default listItemWithContent;
