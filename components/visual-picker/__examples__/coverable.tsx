import { useState } from 'react';
import VisualPicker from '@salesforce/design-system-react/components/visual-picker';
import Radio from '@salesforce/design-system-react/components/radio';
import Checkbox from '@salesforce/design-system-react/components/checkbox';
import Icon from '@salesforce/design-system-react/components/icon';

export default function VisualPickerCoverable() {
	const [radio, setRadio] = useState<string | null>(null);
	const [checkboxes, setCheckboxes] = useState<Record<string, boolean>>({});

	const handleCheckboxChange =
		(id: string) => (_event: unknown, data: { checked: boolean }) => {
			setCheckboxes((previous) => ({ ...previous, [id]: data.checked }));
		};

	return (
		<div
			style={{
				padding: '4rem 1rem 0px',
				background: 'rgb(244, 246, 249)',
			}}
		>
			<h1>Radio</h1>
			<VisualPicker
				label="Select any one"
				id="visual-picker-coverable-radio"
				coverable
			>
				<Radio
					variant="visual-picker"
					labels={{ label: 'Connected App' }}
					id="visual-picker-coverable-radio-1"
					checked={radio === 'visual-picker-coverable-radio-1'}
					onChange={() => setRadio('visual-picker-coverable-radio-1')}
					visualPickerFigureSelected={
						<Icon
							category="utility"
							name="check"
							colorVariant="base"
							size="large"
						/>
					}
					visualPickerFigureNotSelected={
						<Icon category="utility" name="connected_apps" size="large" />
					}
				/>
				<Radio
					variant="visual-picker"
					labels={{ label: 'Custom App' }}
					id="visual-picker-coverable-radio-2"
					checked={radio === 'visual-picker-coverable-radio-2'}
					onChange={() => setRadio('visual-picker-coverable-radio-2')}
					visualPickerFigureSelected={
						<Icon
							category="utility"
							name="check"
							colorVariant="base"
							size="large"
						/>
					}
					visualPickerFigureNotSelected={
						<Icon category="utility" name="custom_apps" size="large" />
					}
				/>
			</VisualPicker>
			<hr />
			<h1>Checkbox</h1>
			<VisualPicker
				label="Add the following object(s)"
				id="visual-picker-coverable-checkbox"
				coverable
			>
				<Checkbox
					variant="visual-picker"
					labels={{ label: 'Account' }}
					id="visual-picker-coverable-checkbox-1"
					checked={!!checkboxes['visual-picker-coverable-checkbox-1']}
					onChange={handleCheckboxChange('visual-picker-coverable-checkbox-1')}
					visualPickerFigureSelected={
						<Icon
							category="utility"
							name="check"
							colorVariant="base"
							size="large"
						/>
					}
					visualPickerFigureNotSelected={
						<Icon category="standard" name="account" size="large" />
					}
				/>
				<Checkbox
					variant="visual-picker"
					labels={{ label: 'Lead' }}
					id="visual-picker-coverable-checkbox-2"
					checked={!!checkboxes['visual-picker-coverable-checkbox-2']}
					onChange={handleCheckboxChange('visual-picker-coverable-checkbox-2')}
					visualPickerFigureSelected={
						<Icon
							category="utility"
							name="check"
							colorVariant="base"
							size="large"
						/>
					}
					visualPickerFigureNotSelected={
						<Icon category="standard" name="lead" size="large" />
					}
				/>
				<Checkbox
					variant="visual-picker"
					labels={{ label: 'Orders' }}
					id="visual-picker-coverable-checkbox-3"
					checked={!!checkboxes['visual-picker-coverable-checkbox-3']}
					onChange={handleCheckboxChange('visual-picker-coverable-checkbox-3')}
					visualPickerFigureSelected={
						<Icon
							category="utility"
							name="check"
							colorVariant="base"
							size="large"
						/>
					}
					visualPickerFigureNotSelected={
						<Icon category="standard" name="orders" size="large" />
					}
				/>
			</VisualPicker>
		</div>
	);
}
