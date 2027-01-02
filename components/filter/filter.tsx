/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import React, { useCallback, useContext, useMemo } from 'react';
import classNames from 'classnames';

import Button from '../button';
import Popover from '../popover';

import { FILTER } from '../../utilities/constants';
import generateId from '../../utilities/generate-id';
import { useControllableState } from '../../utilities/hooks';
import { getElementProp } from '../../utilities/element-prop';
import FilterErrorIdContext from './private/error-id-context';

import {
	FilterAssistiveText,
	FilterChangeHandler,
	FilterRemoveHandler,
} from './types';
import type { ClassNameValue } from '../../types/common';

export interface FilterProps {
	/** Aligns the popover with the respective side of the trigger */
	align?: 'left' | 'right';
	/** Assistive text for accessibility */
	assistiveText?: FilterAssistiveText;
	/** Contents of popover - dropdowns and inputs that set filter criteria */
	children?: React.ReactNode;
	/** Custom CSS classes for slds-filters__item node */
	className?: ClassNameValue;
	/**
	 * Error message for a Filter inside a `PanelFilterList`. The list shows it below the
	 * filter and sets `isError`. A standalone Filter doesn't render it.
	 */
	errorLabel?: string;
	/**
	 * Applies error state styling. Inside a `PanelFilterList` with `errorLabel`, the filter is
	 * also described by the error message.
	 */
	isError?: boolean;
	/** Unique ID for keyboard navigation and ARIA support */
	id?: string;
	/** If true, the filter will not display an editing popover when clicked */
	isLocked?: boolean;
	/** Applies new filter styling */
	isNew?: boolean;
	/** If true, the filter will not include a remove button */
	isPermanent?: boolean;
	/** Callback when Done within the Popover is clicked */
	onChange?: FilterChangeHandler;
	/** Callback when "Remove Filter" button is clicked */
	onRemove?: FilterRemoveHandler;
	/** Callback when Filter is clicked */
	onClick?: () => void;
	/** Custom Popover component with overridable props */
	popover?: React.ReactElement;
	/** The filter predicate (e.g., "is PURPLE") */
	predicate?: React.ReactNode;
	/** The filter property (e.g., "Hair Color") */
	property?: React.ReactNode;
}

// `property` and `predicate` are ReactNodes. Only their text goes in the default name of the
// remove button: an element would print as "[object Object]".
const textOf = (node: React.ReactNode): string =>
	React.Children.toArray(node)
		.filter(
			(child): child is string | number =>
				typeof child === 'string' || typeof child === 'number'
		)
		.join('');

const defaultRemoveFilterText = (
	property: React.ReactNode,
	predicate: React.ReactNode
): string => {
	const parts = [textOf(property), textOf(predicate)].filter(Boolean);
	return parts.length > 0
		? `Remove Filter: ${parts.join(' ')}`
		: 'Remove Filter';
};

const defaultAssistiveText: FilterAssistiveText = {
	editFilter: 'Edit filter:',
	editFilterHeading: 'Choose filter criteria',
};

/**
 * A Filter is a popover with custom trigger. It can be used by Panel Filtering.
 * Menus within a Filter Popover will need to not have "portal mounts" and be inline.
 */
const Filter: React.FC<FilterProps> = ({
	align = 'left',
	assistiveText: assistiveTextProp,
	children,
	className,
	isError = false,
	id: idProp,
	isLocked = false,
	isNew = false,
	isPermanent = false,
	onChange,
	onRemove,
	onClick,
	popover,
	predicate = 'New Filter',
	property,
}) => {
	// Generate stable ID
	const generatedId = useMemo(() => generateId(), []);
	const id = idProp || generatedId;
	// Only describe the filter by an error element that is rendered
	const errorId = useContext(FilterErrorIdContext);
	const errorDescribedBy = isError ? errorId : undefined;

	// Popover state: controlled when the custom popover sets `isOpen`, otherwise internal and seeded
	// from its `defaultIsOpen`
	const popoverIsOpenProp = popover && getElementProp(popover, 'isOpen');
	const popoverDefaultIsOpen =
		popover && getElementProp(popover, 'defaultIsOpen');
	const [popoverIsOpen, setPopoverIsOpen] = useControllableState(
		typeof popoverIsOpenProp === 'boolean' ? popoverIsOpenProp : undefined,
		typeof popoverDefaultIsOpen === 'boolean' ? popoverDefaultIsOpen : false
	);

	// Merge assistive text with defaults
	const assistiveText = useMemo<FilterAssistiveText>(
		() => ({
			...defaultAssistiveText,
			...assistiveTextProp,
			removeFilter:
				assistiveTextProp?.removeFilter ||
				defaultRemoveFilterText(property, predicate),
		}),
		[assistiveTextProp, property, predicate]
	);

	// Handle filter click
	const handleFilterClick = useCallback(() => {
		setPopoverIsOpen(true);
		onClick?.();
	}, [onClick, setPopoverIsOpen]);

	// Handle popover close
	const handleClose = useCallback(() => {
		setPopoverIsOpen(false);
	}, [setPopoverIsOpen]);

	// Handle change (Done button clicked)
	const handleChange = useCallback(
		(event: React.MouseEvent<HTMLButtonElement>) => {
			setPopoverIsOpen(false);
			onChange?.(event, { id });
		},
		[onChange, id, setPopoverIsOpen]
	);

	// Handle remove
	const handleRemove = useCallback(
		(event: React.MouseEvent<HTMLButtonElement>) => {
			onRemove?.(event, { id });
		},
		[onRemove, id]
	);

	// Build popover body
	const popoverBody = (
		<div>
			<h4 className="slds-assistive-text" id={`${id}-popover-heading`}>
				{assistiveText.editFilterHeading}
			</h4>
			{children}
			<div className="slds-m-top_small slds-text-align_right">
				<Button
					className="slds-col_bump-left"
					label="Done"
					onClick={handleChange}
				/>
			</div>
		</div>
	);

	// Build popover props
	const popoverProps = {
		ariaLabelledby: `${id}-popover-heading`,
		align,
		body: popoverBody,
		heading: '',
		id,
		onClose: handleClose,
		onRequestClose: handleClose,
		position: 'overflowBoundaryElement' as const,
		className: 'slds-grow',
		// Merge with custom popover props if provided
		...(popover?.props || {}),
		isOpen: popoverIsOpen,
		// Remove children from merged props
		children: undefined,
	};

	// Trigger button content
	const triggerContent = (
		<>
			<span className="slds-assistive-text">{assistiveText.editFilter}</span>
			{property ? (
				<span className="slds-show slds-text-body_small">{property}</span>
			) : null}
			<span className="slds-show">{predicate}</span>
		</>
	);

	return (
		<div
			className={classNames(
				'slds-filters__item',
				'slds-grid',
				'slds-grid_vertical-align-center',
				{
					'slds-is-locked': isLocked,
					'slds-is-new': isNew,
					'slds-has-error': isError,
				},
				className
			)}
		>
			{!isLocked && (children || popover) ? (
				// @ts-expect-error - Popover props are complex with overrides
				<Popover {...popoverProps}>
					<button
						className="slds-button_reset slds-grow slds-has-blur-focus"
						onClick={handleFilterClick}
						aria-describedby={errorDescribedBy}
						type="button"
					>
						{triggerContent}
					</button>
				</Popover>
			) : (
				<button
					aria-describedby={errorDescribedBy}
					className="slds-button_reset slds-grow slds-has-blur-focus"
					disabled
					type="button"
				>
					<span className="slds-show slds-text-body_small">{property}</span>
					<span className="slds-show">{predicate}</span>
				</button>
			)}
			{!isPermanent && !isLocked && (
				<Button
					assistiveText={{ icon: assistiveText.removeFilter }}
					hint
					iconCategory="utility"
					iconName="delete"
					iconSize="small"
					iconVariant="bare"
					onClick={handleRemove}
					title={assistiveText.removeFilter}
					variant="icon"
				/>
			)}
		</div>
	);
};

Filter.displayName = FILTER;

export default Filter;
