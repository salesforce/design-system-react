import { useState } from 'react';
import Textarea from '@salesforce/design-system-react/components/textarea';

export default function TextareaError() {
	const [value, setValue] = useState('');

	return (
		<Textarea
			aria-describedby="error-1"
			id="text-area-error"
			hasError
			labels={{ label: 'Textarea Label', error: 'This field is required' }}
			name="required-textarea-error"
			required
			placeholder="Placeholder Text"
			onChange={(event, data) => setValue(data.value)}
			value={value}
		/>
	);
}
