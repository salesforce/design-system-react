import { Highlighter } from '@salesforce/design-system-react';

// A RegExp keeps its own flags: this marks each word that starts with "app",
// in any case.
const RegExpSearch = () => (
	<Highlighter search={/\bapp\w*/i}>
		Apples and applications appear in the apparel app.
	</Highlighter>
);

export default RegExpSearch;
