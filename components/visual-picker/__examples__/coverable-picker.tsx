import { useState } from 'react';
import VisualPicker from '@salesforce/design-system-react/components/visual-picker';
import Radio from '@salesforce/design-system-react/components/radio';
import Icon from '@salesforce/design-system-react/components/icon';

// Icons cover the tile, swapped for a check when selected.
const coverableSelected = (
	<Icon category="utility" name="check" colorVariant="base" size="large" />
);

export default function VisualPickerCoverablePicker() {
	const [selected, setSelected] = useState('option1');

	return (
		<VisualPicker
			id="coverable-picker"
			label="Select with Cover Effect"
			coverable
		>
			<Radio
				variant="visual-picker"
				id="option1"
				labels={{ label: 'Connected App' }}
				checked={selected === 'option1'}
				onChange={() => setSelected('option1')}
				visualPickerFigureSelected={coverableSelected}
				visualPickerFigureNotSelected={
					<Icon category="utility" name="connected_apps" size="large" />
				}
			/>
			<Radio
				variant="visual-picker"
				id="option2"
				labels={{ label: 'Custom App' }}
				checked={selected === 'option2'}
				onChange={() => setSelected('option2')}
				visualPickerFigureSelected={coverableSelected}
				visualPickerFigureNotSelected={
					<Icon category="utility" name="custom_apps" size="large" />
				}
			/>
		</VisualPicker>
	);
}
