import { useState } from 'react';
import { InputSearch } from '@salesforce/design-system-react';

// `value` is controlled: keep it in state. The clear button shows while the
// input has text. An `onSearch` handler makes the search icon a button.
const handleSearch = () => undefined;

const SearchClearable = () => {
	const [value, setValue] = useState('');
	return (
		<InputSearch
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
