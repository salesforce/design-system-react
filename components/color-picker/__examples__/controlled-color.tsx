import { useState } from 'react';
import ColorPicker from '@salesforce/design-system-react/components/color-picker';

// `value` is controlled: keep it in state and update it from `onChange`.
// The popover's `isOpen` is left out, so ColorPicker opens and closes itself.
const ControlledColor = () => {
	const [value, setValue] = useState('');
	return (
		<ColorPicker
			events={{ onChange: (event, { color }) => setValue(color) }}
			id="default-color-picker"
			labels={{ label: 'Choose Color' }}
			value={value}
		/>
	);
};

export default ControlledColor;
