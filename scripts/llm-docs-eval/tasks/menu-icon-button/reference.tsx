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
				onSelect={(_event, data) => setChosen(String(data.option.label))}
			/>
			{chosen && <p>Chose: {chosen}</p>}
		</IconSettings>
	);
}
