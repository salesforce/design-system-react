/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// Type-level regression tests, checked by `npm run typecheck`. Each
// `@ts-expect-error` fails the build if the line below it stops erroring.

import {
	comboboxAddSubheadings,
	comboboxFilterAndLimit,
	SLDSComboboxFilterAndLimit,
	type ComboboxAddSubheadingsArgs,
	type ComboboxFilterArgs,
	type ComboboxItemOption,
	type ComboboxOption,
} from '../../index';

type MyOption = ComboboxItemOption & { accountId: number };

const myOptions: readonly MyOption[] = [
	{ id: '1', label: 'Acme', subTitle: 'Account', accountId: 1 },
	{ id: '2', label: 'Salesforce', category: 'account', accountId: 2 },
];

const subheadings: ComboboxOption[] = [
	{ id: 'account', label: 'Accounts', type: 'separator' },
];

// The result keeps the options' type.
const filtered = comboboxFilterAndLimit({
	inputValue: 'ac',
	limit: 5,
	options: myOptions,
	selection: [],
});
export const filteredOptions: MyOption[] = filtered;
export const accountId: number = filtered[0].accountId;

export const sldsFiltered: MyOption[] = SLDSComboboxFilterAndLimit({
	options: myOptions,
	selection: [myOptions[0]],
});

// A selection of a wider option type does not widen the result.
const selection: ComboboxOption[] = [];
export const widerSelection: MyOption[] = comboboxFilterAndLimit({
	options: myOptions,
	selection,
});

export const filterArgs: ComboboxFilterArgs<MyOption> = {
	options: myOptions,
	selection: [],
};

export const grouped: Array<MyOption | ComboboxOption> = comboboxAddSubheadings(
	{ subheadings, filteredOptions: filtered }
);

export const subheadingArgs: ComboboxAddSubheadingsArgs<MyOption> = {
	subheadings,
	filteredOptions: myOptions,
};

// @ts-expect-error the result has the options' type, not any
export const notAny: string[] = comboboxFilterAndLimit({
	options: myOptions,
	selection: [],
});

export const labelNumber = comboboxFilterAndLimit({
	// @ts-expect-error options must match ComboboxOption
	options: [{ id: '1', label: 1 }],
	selection: [],
});

// @ts-expect-error options is required
export const missingOptions = comboboxFilterAndLimit({ selection: [] });

// @ts-expect-error selection is required: the helper reads it unconditionally
export const missingSelection = comboboxFilterAndLimit({ options: myOptions });

export const limitString = comboboxFilterAndLimit({
	options: myOptions,
	selection: [],
	// @ts-expect-error limit is a number
	limit: '10',
});

export const inputValueNumber = comboboxFilterAndLimit({
	options: myOptions,
	selection: [],
	// @ts-expect-error inputValue is a string
	inputValue: 1,
});

export const subheadingsAny = comboboxAddSubheadings({
	// @ts-expect-error subheadings must match ComboboxOption
	subheadings: [{ label: 'Accounts' }],
	filteredOptions: myOptions,
});

// @ts-expect-error filteredOptions is required
export const missingFilteredOptions = comboboxAddSubheadings({ subheadings });

// @ts-expect-error the result can hold subheadings, not only MyOption
export const groupedNarrow: MyOption[] = comboboxAddSubheadings({
	subheadings,
	filteredOptions: myOptions,
});
