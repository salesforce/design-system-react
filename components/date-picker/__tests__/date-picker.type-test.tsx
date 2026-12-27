/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// Type-level regression tests, checked by `npm run typecheck`. Each
// `@ts-expect-error` fails the build if the line below it stops erroring.

import DatePicker from '../index';
import Input from '../../input';

export const controlled = (
	<DatePicker
		onChange={(_event, data) => {
			const next: Date | null = data.date;
			return next;
		}}
		value={null}
	/>
);

// @ts-expect-error `onChange` is required unless `disabled` is set
export const missingOnChange = <DatePicker value={null} />;

export const disabledWithoutOnChange = <DatePicker disabled value={null} />;

// The calendar calls `dateDisabled({ date })`, so the type must match.
const required = { onChange: () => {}, value: null };

export const dateDisabled = (
	<DatePicker {...required} dateDisabled={({ date }) => date.getDay() === 0} />
);

const isSundayFromBareDate = (date: Date) => date.getDay() === 0;

export const bareDateDisabled = (
	// @ts-expect-error `dateDisabled` receives `{ date }`, not a bare Date
	<DatePicker {...required} dateDisabled={isSundayFromBareDate} />
);

export const calendarFocus = (
	<DatePicker
		{...required}
		onCalendarFocus={(_event, { direction }) => {
			const known: 'next' | 'previous' | undefined = direction;
			return known;
		}}
	/>
);

export const inputProps = (
	<DatePicker
		{...required}
		input={<Input required onBlur={() => {}} onFocus={() => {}} />}
	/>
);

export const removedRequired = (
	// @ts-expect-error 11.0.0 removed `required`; set it on your own `Input` in `input`
	<DatePicker {...required} required />
);

export const removedOnBlur = (
	// @ts-expect-error 11.0.0 removed `onBlur`; set it on your own `Input` in `input`
	<DatePicker {...required} onBlur={() => {}} />
);

export const removedOnFocus = (
	// @ts-expect-error 11.0.0 removed `onFocus`; set it on your own `Input` in `input`
	<DatePicker {...required} onFocus={() => {}} />
);

export const removedOnKeyDown = (
	// @ts-expect-error 11.0.0 removed `onKeyDown`; set it on your own `Input` in `input`
	<DatePicker {...required} onKeyDown={() => {}} />
);
