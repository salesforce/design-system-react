import { useState } from 'react';
import ButtonGroup from '@salesforce/design-system-react/components/button-group';
import Checkbox, {
	type CheckboxChangeHandler,
} from '@salesforce/design-system-react/components/checkbox';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];

export default function CheckboxButtonGroup() {
	const [checked, setChecked] = useState<Record<string, boolean>>({});

	const handleChange =
		(id: string): CheckboxChangeHandler =>
		(event, data) => {
			setChecked((previous) => ({ ...previous, [id]: data.checked }));
		};

	return (
		<ButtonGroup
			labels={{
				label: 'Scheduled Day(s)',
			}}
			id="button-group-checkbox"
			variant="checkbox"
		>
			{days.map((day) => {
				const id = `ButtonGroupExample${day}`;
				return (
					<Checkbox
						key={id}
						checked={!!checked[id]}
						id={id}
						labels={{ label: day }}
						onChange={handleChange(id)}
					/>
				);
			})}
		</ButtonGroup>
	);
}
