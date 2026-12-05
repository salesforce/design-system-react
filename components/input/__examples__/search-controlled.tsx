import { useState } from 'react';
import Search from '@salesforce/design-system-react/components/input/search';

// `value` is controlled. `onSearch` fires on Enter or a click on the search
// icon, and this example lists three results for the value.
const SearchControlled = () => {
	const [value, setValue] = useState('');
	const [results, setResults] = useState<string[]>([]);

	const handleSearch = () => {
		if (value.trim()) {
			setResults([
				`Result 1 for "${value}"`,
				`Result 2 for "${value}"`,
				`Result 3 for "${value}"`,
			]);
		}
	};

	const handleClear = () => {
		setValue('');
		setResults([]);
	};

	return (
		<div>
			<Search
				id="controlled-search"
				placeholder="Search and press Enter"
				assistiveText={{ label: 'Search' }}
				value={value}
				onChange={(event, data) => setValue(data.value)}
				clearable={value.length > 0}
				onClear={handleClear}
				onSearch={handleSearch}
			/>
			{results.length > 0 && (
				<ul className="slds-m-top_small slds-list_dotted">
					{results.map((result) => (
						<li key={result} className="slds-item">
							{result}
						</li>
					))}
				</ul>
			)}
		</div>
	);
};

export default SearchControlled;
