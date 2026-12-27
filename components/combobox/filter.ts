/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */
import escapeRegExp from 'lodash.escaperegexp';

import type { ComboboxOption } from './types';

/** Argument of `comboboxFilterAndLimit` */
export type ComboboxFilterArgs<T extends ComboboxOption> = {
	/** Search term matched, case-insensitively, against string `label` and `subTitle` values. Without one, every option matches */
	inputValue?: string;
	/** Maximum number of options returned. Defaults to 10 */
	limit?: number;
	/** Options to filter. Separators always match */
	options: readonly T[];
	/** Selected options. Options with a selected `id` are left out */
	selection: readonly ComboboxOption[];
};

/**
 * SLDS recommends auto-complete/search inputs menus have a limit of 10 items.
 */
const filter = <T extends ComboboxOption>({
	inputValue,
	limit = 10,
	options,
	selection,
}: ComboboxFilterArgs<T>): T[] => {
	const inputValueRegExp = new RegExp(escapeRegExp(inputValue), 'ig');
	return options
		.filter((option) => {
			// Separators may pass a label render function; only strings are searched.
			const searchTermFoundInLabel =
				typeof option.label === 'string'
					? option.label.match(inputValueRegExp)
					: false;
			const searchTermFoundInSubtitle = option.subTitle
				? option.subTitle.match(inputValueRegExp)
				: false;
			const isSeparator = option.type === 'separator';
			const notAlreadySelected = !selection.some((sel) => sel.id === option.id);

			return (
				(!inputValue ||
					isSeparator ||
					searchTermFoundInLabel ||
					searchTermFoundInSubtitle) &&
				notAlreadySelected
			);
		})
		.splice(0, limit);
};
export default filter;
