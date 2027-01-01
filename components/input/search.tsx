/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import React, { type KeyboardEvent } from 'react';

import Input, { type InputBaseProps, type InputAssistiveText } from './index';
import InputIcon from '../icon/input-icon/index';
import checkProps from './check-props';
import componentDoc from './component.json';
import KEYS from '../../utilities/key-code';
import EventUtil from '../../utilities/event';
import { SEARCH } from '../../utilities/constants';

/**
 * Assistive text for Search component
 */
export interface SearchAssistiveText extends InputAssistiveText {
	/** Label for the search input */
	label?: string;
}

/** A visible `label`, or `assistiveText.label` for a visually hidden one, not both. */
type SearchLabelProps =
	| {
			/** Visible label above the input */
			label?: string;
			/** Assistive text for accessibility */
			assistiveText?: SearchAssistiveText & { label?: never };
	  }
	| {
			/** Unset when the label is visually hidden in `assistiveText.label`. */
			label?: undefined;
			/** Assistive text for accessibility */
			assistiveText?: SearchAssistiveText;
	  };

/**
 * Props for the Search component
 */
export type SearchProps = SearchBaseProps & SearchLabelProps;

/** The Search props other than the label */
export interface SearchBaseProps extends Omit<
	InputBaseProps,
	'assistiveText' | 'iconLeft' | 'iconRight'
> {
	/** Adds a clear button to the right of the input */
	clearable?: boolean;
	/** Handler for clear button click */
	onClear?: (event: React.MouseEvent) => void;
	/** Handler for search (enter key or search icon click) */
	onSearch?: (
		event: KeyboardEvent<HTMLInputElement> | React.MouseEvent
	) => void;
}

const handleKeyDown = (
	event: KeyboardEvent<HTMLInputElement>,
	onSearch?: (event: KeyboardEvent<HTMLInputElement> | React.MouseEvent) => void
) => {
	if (event.key === KEYS.ENTER && onSearch && !EventUtil.isComposing(event)) {
		EventUtil.trapImmediate(event);
		onSearch(event);
	}
};

/**
 * A `Search` is an `Input` which renders the search icon by default.
 * It can be cleared, too. All `Input` props not specified as props
 * already may be used with this component and will override defaults.
 *
 * @see https://lightningdesignsystem.com/components/input/
 */
const Search = ({
	assistiveText,
	label,
	clearable = false,
	onClear,
	onKeyDown,
	onSearch,
	placeholder,
	...props
}: SearchProps) => {
	checkProps(
		SEARCH,
		{
			assistiveText,
			label,
			clearable,
			onClear,
			onKeyDown,
			onSearch,
			placeholder,
			...props,
		},
		componentDoc
	);

	const mergedAssistiveText: InputAssistiveText = {
		label: assistiveText?.label,
	};

	return (
		<Input
			{...(label === undefined
				? { assistiveText: mergedAssistiveText }
				: { label })}
			iconLeft={
				<InputIcon
					assistiveText={{ icon: 'Search' }}
					category="utility"
					name="search"
					onClick={onSearch}
				/>
			}
			iconRight={
				clearable ? (
					<InputIcon
						assistiveText={{ icon: 'Clear' }}
						category="utility"
						name="clear"
						onClick={onClear}
					/>
				) : null
			}
			onKeyDown={
				onSearch || onKeyDown
					? (event) => {
							onKeyDown?.(event);
							handleKeyDown(event, onSearch);
						}
					: undefined
			}
			placeholder={placeholder}
			{...props}
		/>
	);
};

Search.displayName = SEARCH;

export default Search;
