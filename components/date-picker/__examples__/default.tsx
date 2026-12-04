import { useState } from 'react';
import DatePicker from '@salesforce/design-system-react/components/date-picker';

// Format a date as M/D/YYYY.
const formatDate = (date: Date | null | undefined): string =>
	date ? `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}` : '';

// Parse a date typed as M-D-YYYY or M/D/YYYY.
const parseDate = (dateString: string): Date => {
	const [month, day, year] = dateString.split(/[/-]/).map(Number);
	return new Date(year, month - 1, day);
};

// `value` is controlled: keep the date in state and update it in `onChange`.
const Default = () => {
	const [value, setValue] = useState<Date | null>(null);
	return (
		<DatePicker
			labels={{ label: 'Date' }}
			onChange={(event, data) => setValue(data.date)}
			formatter={formatDate}
			parser={parseDate}
			value={value}
		/>
	);
};

export default Default;
