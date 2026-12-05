import { useState } from 'react';
import Input from '@salesforce/design-system-react/components/input';

// Each counter's `value` is controlled: keep it in state and update it from
// `onChange`.
const CounterInput = () => {
	const [value1, setValue1] = useState<string | number>('');
	const [value2, setValue2] = useState<string | number>(10);
	const [value3, setValue3] = useState<string | number>(10);
	const [value4, setValue4] = useState<string | number>(10.0);

	return (
		<div>
			<div>
				<h1 className="slds-text-title_caps slds-p-vertical_medium">
					1. Simple counter input
				</h1>
				<Input
					id="counter-input-1"
					label="My Label"
					onChange={(event, data) => setValue1(data.value)}
					value={value1}
					variant="counter"
				/>
			</div>
			<div>
				<h1 className="slds-text-title_caps slds-p-vertical_medium">
					2. Controlled counter input
				</h1>
				<Input
					id="counter-input-2"
					label="My Label"
					onChange={(event, data) => setValue2(data.value)}
					value={value2}
					variant="counter"
				/>
			</div>
			<div>
				<h1 className="slds-text-title_caps slds-p-vertical_medium">
					3. Controlled counter input with min/max values and custom step size
				</h1>
				<Input
					id="counter-input-3"
					label="My Label"
					minValue={2}
					maxValue={30}
					onChange={(event, data) => setValue3(data.value)}
					step={2}
					value={value3}
					variant="counter"
				/>
			</div>
			<div>
				<h1 className="slds-text-title_caps slds-p-vertical_medium">
					4. Counter input with floating step size
				</h1>
				<Input
					id="counter-input-4"
					label="My Label"
					onChange={(event, data) => setValue4(data.value)}
					step={0.1}
					value={value4}
					variant="counter"
				/>
			</div>
			<div>
				<h1 className="slds-text-title_caps slds-p-vertical_medium">
					5. Disabled counter input
				</h1>
				<Input
					disabled
					id="counter-input-5"
					label="My Label"
					variant="counter"
					value="10"
				/>
			</div>
			<div>
				<h1 className="slds-text-title_caps slds-p-vertical_medium">
					6. Readonly counter input
				</h1>
				<Input
					id="counter-input-6"
					label="My Label"
					readOnly
					variant="counter"
					value="10"
				/>
			</div>
		</div>
	);
};

export default CounterInput;
