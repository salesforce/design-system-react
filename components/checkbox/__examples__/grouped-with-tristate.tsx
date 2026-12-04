import { useRef, useState } from 'react';
import Checkbox from '@salesforce/design-system-react/components/checkbox';

type Condiment = 'mayonnaise' | 'mustard' | 'oil' | 'vinegar';
type CondimentState = Record<Condiment, boolean>;

const condiments: { key: Condiment; label: string }[] = [
	{ key: 'mayonnaise', label: 'Mayonnaise' },
	{ key: 'mustard', label: 'Mustard' },
	{ key: 'oil', label: 'Oil' },
	{ key: 'vinegar', label: 'Vinegar' },
];

const setAll = (value: boolean): CondimentState => ({
	mayonnaise: value,
	mustard: value,
	oil: value,
	vinegar: value,
});

export default function CheckboxGroupedWithTristate() {
	const [state, setState] = useState<CondimentState>({
		mayonnaise: true,
		mustard: false,
		oil: true,
		vinegar: false,
	});
	const previousMixedState = useRef<CondimentState>({ ...state });

	const values = Object.values(state);
	const allCondimentsStatus: boolean | 'mixed' = values.every(Boolean)
		? true
		: values.some(Boolean)
			? 'mixed'
			: false;

	const handleAllChange = () => {
		if (allCondimentsStatus === false) {
			const previous = previousMixedState.current;
			setState(
				Object.values(previous).some(Boolean) ? { ...previous } : setAll(true)
			);
		} else if (allCondimentsStatus === 'mixed') {
			previousMixedState.current = { ...state };
			setState(setAll(true));
		} else {
			setState(setAll(false));
		}
	};

	const handleSubCheckboxChange = (key: Condiment) => {
		const newState = { ...state, [key]: !state[key] };
		previousMixedState.current = { ...newState };
		setState(newState);
	};

	return (
		<fieldset>
			<legend className="slds-p-bottom_xx-small">Grouped with Tristate</legend>
			<Checkbox
				aria-checked={allCondimentsStatus}
				aria-controls="checkbox-mayonnaise checkbox-mustard checkbox-oil checkbox-vinegar"
				assistiveText={{
					label: 'All Condiments',
				}}
				checked={allCondimentsStatus === true}
				id="checkbox-example-all-condiments"
				indeterminate={allCondimentsStatus === 'mixed'}
				labels={{
					label: 'All Condiments',
				}}
				onChange={handleAllChange}
			/>
			<ul className="slds-p-left_large slds-p-top_xx-small">
				{condiments.map(({ key, label }) => (
					<li key={key}>
						<Checkbox
							assistiveText={{
								label,
							}}
							checked={state[key]}
							id={`checkbox-${key}`}
							labels={{
								label,
							}}
							onChange={() => {
								handleSubCheckboxChange(key);
							}}
						/>
					</li>
				))}
			</ul>
		</fieldset>
	);
}
