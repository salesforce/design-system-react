/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import { forwardRef, type ForwardedRef } from 'react';
import Datepicker, { type DatePickerProps } from './date-picker';

export type {
	DatePickerProps,
	DatePickerAssistiveText,
	DatePickerLabels,
	DatePickerChangeData,
	DatePickerChangeHandler,
	DatePickerChangeProps,
	DatePickerCloseData,
	DatePickerFocusDirection,
	DatePickerRequestCloseData,
	DatePickerRequestCloseTrigger,
	DatePickerRequestOpenData,
	DatePickerRequestOpenTrigger,
} from './date-picker';

// This wrapper keeps the markup of the old click-outside HOC. Click-outside
// detection now lives in `date-picker.tsx`, so it can call the internal close
// handler directly, for controlled and uncontrolled use.

/**
 * A date input with a calendar popover. The user types a date or picks one
 * from the calendar. Pass the date in `value` and update it from `onChange`.
 */
const DatepickerWithClickOutside = forwardRef<HTMLDivElement, DatePickerProps>(
	(props, _ref: ForwardedRef<HTMLDivElement>) => (
		<div>
			<Datepicker {...props} />
		</div>
	)
);

DatepickerWithClickOutside.displayName = 'DatepickerWithClickOutside';

export default DatepickerWithClickOutside;
