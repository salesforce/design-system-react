/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import {
	forwardRef,
	useEffect,
	useId,
	type MouseEvent,
	type ReactElement,
} from 'react';
import classNames from 'classnames';
import { VERTICAL_NAVIGATION } from '../../utilities/constants';
import { checkRequiredProps } from './check-props';
import componentDoc from './component.json';
import type { BadgeProps } from '../badge';
import type { IconProps } from '../icon';
import Item from './private/item';
import type { ClassNameValue } from '../../types/common';

/**
 * Navigation item structure
 */
export interface VerticalNavigationItem {
	/** Unique identifier */
	id: string;
	/** Display label */
	label: string;
	/** URL for the link. Without one the item renders a button. */
	url?: string;
	/** `Icon` rendered before the label. Its `size` sets the right margin. */
	icon?: ReactElement<IconProps>;
	/** `Badge` rendered after the label, aligned right */
	notificationBadge?: ReactElement<BadgeProps>;
}

/** @deprecated Use `VerticalNavigationItem`. 11.0.0 removes `NavigationItem`. */
export type NavigationItem = VerticalNavigationItem;

/**
 * Navigation category structure
 */
export interface VerticalNavigationCategory {
	/** Unique identifier */
	id: string;
	/** Category label */
	label: string;
	/** Items in this category */
	items: VerticalNavigationItem[];
}

/** @deprecated Use `VerticalNavigationCategory`. 11.0.0 removes `NavigationCategory`. */
export type NavigationCategory = VerticalNavigationCategory;

/**
 * Selection event data
 */
export interface VerticalNavigationSelectData {
	item: VerticalNavigationItem;
}

/** @deprecated Use `VerticalNavigationSelectData`. 11.0.0 removes `NavigationSelectData`. */
export type NavigationSelectData = VerticalNavigationSelectData;

/**
 * Props for the VerticalNavigation component
 */
export interface VerticalNavigationProps {
	/** Array of navigation categories */
	categories: VerticalNavigationCategory[];
	/** CSS classes for the root `nav.slds-nav-vertical` element */
	className?: ClassNameValue;
	/** HTML id */
	id?: string;
	/**
	 * Called when an item is clicked, with the click event and `{ item }`. The navigation is
	 * controlled: update `selectedId` from this callback to change the selected item.
	 * Items with a `url` render a link; items without one render a button.
	 */
	onSelect: (
		event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
		data: VerticalNavigationSelectData
	) => void;
	/**
	 * `id` of the selected item (required, controlled). Pass `null` when no item is selected.
	 */
	selectedId: string | null;
}

/**
 * Vertical Navigation represents a list of links that either take the user
 * to another page or parts of the page the user is in.
 */
const VerticalNavigation = forwardRef<HTMLElement, VerticalNavigationProps>(
	({ categories, className, id: propId, onSelect, selectedId }, ref) => {
		const generatedId = useId();
		const rootId = propId || generatedId;

		// Selection is controlled. Before v11 a missing `selectedId` selected the
		// first item, so warn in development when it is omitted.
		useEffect(() => {
			checkRequiredProps(VERTICAL_NAVIGATION, { selectedId }, componentDoc);
		});

		return (
			<nav
				id={rootId}
				className={classNames('slds-nav-vertical', className)}
				ref={ref}
			>
				{categories.map((category) => {
					const categoryId = `${rootId}-${category.id}`;
					return (
						<div
							key={`${categoryId}-header`}
							className="slds-nav-vertical__section"
						>
							<h2 id={categoryId} className="slds-nav-vertical__title">
								{category.label}
							</h2>
							<ul key={categoryId}>
								{category.items.map((item) => (
									<Item
										key={item.id}
										item={item}
										isSelected={selectedId != null && item.id === selectedId}
										categoryId={categoryId}
										onSelect={onSelect}
									/>
								))}
							</ul>
						</div>
					);
				})}
			</nav>
		);
	}
);

VerticalNavigation.displayName = VERTICAL_NAVIGATION;

export default VerticalNavigation;
