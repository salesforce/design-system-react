import { useState } from 'react';
import {
	DatePicker,
	DirectionSettings,
	Icon,
	MenuDropdown,
} from '@salesforce/design-system-react';

// Format a date as D/M/YYYY.
const formatDate = (date: Date | null | undefined): string =>
	date ? `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}` : '';

// Parse a date typed as D/M/YYYY.
const parseDate = (dateString: string): Date => {
	const [day, month, year] = dateString.split('/').map(Number);
	return new Date(year, month - 1, day);
};

// A right-to-left app. `DirectionSettings` sets the direction for the keyboard,
// the popup placement and the icon sprite. `dir="rtl"` sets the layout: put it
// on `<html>` in an app. This demo sets it on a `div`. The SLDS stylesheet is
// left-to-right only, so load a right-to-left build of it (for example, one
// made with rtlcss) for the layout to mirror.
const RightToLeft = () => {
	const [value, setValue] = useState<Date | null>(new Date(2024, 5, 14));
	return (
		<DirectionSettings direction="rtl">
			<div dir="rtl" className="slds-grid slds-grid_vertical-align-end">
				<div className="slds-col_padded">
					<DatePicker
						labels={{ label: 'Date' }}
						onChange={(event, data) => setValue(data.date)}
						formatter={formatDate}
						parser={parseDate}
						value={value}
					/>
				</div>
				<div className="slds-col_padded">
					<MenuDropdown
						label="Actions"
						options={[
							{ label: 'Edit', value: 'edit' },
							{ label: 'Delete', value: 'delete' },
						]}
					/>
				</div>
				<div className="slds-col_padded">
					{/* A directional icon: `symbols-rtl.svg` mirrors it */}
					<Icon
						assistiveText={{ label: 'Forward' }}
						category="utility"
						name="forward"
						size="small"
					/>
				</div>
			</div>
		</DirectionSettings>
	);
};

export default RightToLeft;
