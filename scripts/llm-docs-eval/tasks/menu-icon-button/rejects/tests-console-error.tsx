// Reject: writes to the console. The console budget of 0 must fail the tests.
// expect: Unexpected console output: console.error: chose
import { useState } from 'react';
import { IconSettings, MenuDropdown } from '@salesforce/design-system-react';

export default function Solution() {
	const [chosen, setChosen] = useState<string | null>(null);
	return (
		<IconSettings iconPath="/assets/icons">
			<MenuDropdown
				id="row-actions"
				assistiveText={{ icon: 'More actions' }}
				buttonVariant="icon"
				iconCategory="utility"
				iconName="down"
				iconVariant="border-filled"
				options={[
					{ label: 'Edit', value: 'edit' },
					{ label: 'Delete', value: 'delete' },
				]}
				onSelect={(_event, data) => {
					console.error('chose', data.option.value);
					setChosen(String(data.option.label));
				}}
			/>
			{chosen && <p>Chose: {chosen}</p>}
		</IconSettings>
	);
}
