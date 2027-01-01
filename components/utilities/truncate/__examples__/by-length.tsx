import { truncateByLength } from '@salesforce/design-system-react';

// `truncateByLength` cuts a string at a word boundary, with no layout. Here
// the result is at most 30 characters.
const ByLength = () => (
	<p>
		{truncateByLength({
			inputString:
				'Cloud Kicks makes custom sneakers. Each pair is made to order.',
			maxLength: 30,
		})}
	</p>
);

export default ByLength;
