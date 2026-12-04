import { useState } from 'react';
import Textarea from '@salesforce/design-system-react/components/textarea';

export default function TextareaDisabled() {
	const [value, setValue] = useState('');

	return (
		<Textarea
			name="disabled"
			id="text-area-disabled"
			labels={{ label: 'Textarea Label' }}
			disabled
			placeholder="Placeholder Text"
			onChange={(event, data) => setValue(data.value)}
			value={value}
		/>
	);
}
