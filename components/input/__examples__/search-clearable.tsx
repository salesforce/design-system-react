import { useState } from 'react';
import Search from '@salesforce/design-system-react/components/input/search';

// `value` is controlled: keep it in state. The clear button shows while the
// input has text. An `onSearch` handler makes the search icon a button.
const handleSearch = () => undefined;

const SearchClearable = () => {
	const [value, setValue] = useState('');
	return (
		<Search
			id="clearable-search"
			placeholder="Search..."
			assistiveText={{ label: 'Search' }}
			value={value}
			onChange={(event, data) => setValue(data.value)}
			clearable={value.length > 0}
			onClear={() => setValue('')}
			onSearch={handleSearch}
		/>
	);
};

export default SearchClearable;
