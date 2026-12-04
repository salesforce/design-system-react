import { useState } from 'react';
import Textarea from '@salesforce/design-system-react/components/textarea';

export default function TextareaDefault() {
	const [value, setValue] = useState('');

	return (
		<Textarea
			id="unique-id-1"
			labels={{ label: 'Textarea Label' }}
			onChange={(event, data) => setValue(data.value)}
			value={value}
		/>
	);
}
