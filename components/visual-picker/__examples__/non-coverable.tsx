import { useState } from 'react';
import VisualPicker from '@salesforce/design-system-react/components/visual-picker';
import Radio from '@salesforce/design-system-react/components/radio';
import Checkbox from '@salesforce/design-system-react/components/checkbox';

export default function VisualPickerNonCoverable() {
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
				label="Please Select Any One"

				id="visual-picker-non-coverable-radio"
			>
				<Radio
					variant="visual-picker"
					labels={{
						heading: 'Lightning Professional',
						label: 'Complete service CRM for teams of any size',
					}}
					id="visual-picker-non-coverable-radio-1"
					checked={radio === 'visual-picker-non-coverable-radio-1'}
					onChange={() => setRadio('visual-picker-non-coverable-radio-1')}
					value="30"
					visualPickerFigure={
						<span>
							<span className="slds-text-heading_large">$30</span>
							<span className="slds-text-title">USD/user/month *</span>
						</span>
					}
				/>
				<Radio
					variant="visual-picker"
					labels={{
						heading: 'Lightning Enterprise',
						label: 'Everything you need to take support to the next level',
					}}
					id="visual-picker-non-coverable-radio-2"
					checked={radio === 'visual-picker-non-coverable-radio-2'}
					onChange={() => setRadio('visual-picker-non-coverable-radio-2')}
					value="150"
					visualPickerFigure={
						<span>
							<span className="slds-text-heading_large">$150</span>
							<span className="slds-text-title">USD/user/month *</span>
						</span>
					}
				/>
				<Radio
					variant="visual-picker"
					labels={{
						heading: 'Lightning Ultimate',
						label: 'Complete support with enterprise-grade customization',
					}}
					id="visual-picker-non-coverable-radio-3"
					checked={radio === 'visual-picker-non-coverable-radio-3'}
					onChange={() => setRadio('visual-picker-non-coverable-radio-3')}
					disabled
					value="300"
					visualPickerFigure={
						<span>
							<span className="slds-text-heading_large">$300</span>
							<span className="slds-text-title">USD/user/month *</span>
						</span>
					}
				/>
			</VisualPicker>
			<hr />
			<h1>Checkbox</h1>
			<VisualPicker
				label="Add the following object(s)"

				id="visual-picker-non-coverable-checkbox"
			>
				<Checkbox
					variant="visual-picker"
					labels={{
						heading: 'Lightning Professional',
						label: 'Complete service CRM for teams of any size',
					}}
					id="visual-picker-non-coverable-checkbox-1"
					checked={!!checkboxes['visual-picker-non-coverable-checkbox-1']}
					onChange={handleCheckboxChange(
						'visual-picker-non-coverable-checkbox-1'
					)}
					visualPickerFigure={
						<span>
							<span className="slds-text-heading_large">$30</span>
							<span className="slds-text-title">USD/user/month *</span>
						</span>
					}
				/>
				<Checkbox
					variant="visual-picker"
					labels={{
						heading: 'Lightning Enterprise',
						label: 'Everything you need to take support to the next level',
					}}
					id="visual-picker-non-coverable-checkbox-2"
					checked={!!checkboxes['visual-picker-non-coverable-checkbox-2']}
					onChange={handleCheckboxChange(
						'visual-picker-non-coverable-checkbox-2'
					)}
					visualPickerFigure={
						<span>
							<span className="slds-text-heading_large">$150</span>
							<span className="slds-text-title">USD/user/month *</span>
						</span>
					}
				/>
				<Checkbox
					variant="visual-picker"
					labels={{
						heading: 'Lightning Ultimate',
						label: 'Complete support with enterprise-grade customization',
					}}
					id="visual-picker-non-coverable-checkbox-3"
					checked={!!checkboxes['visual-picker-non-coverable-checkbox-3']}
					onChange={handleCheckboxChange(
						'visual-picker-non-coverable-checkbox-3'
					)}
					disabled
					visualPickerFigure={
						<span>
							<span className="slds-text-heading_large">$300</span>
							<span className="slds-text-title">USD/user/month *</span>
						</span>
					}
				/>
			</VisualPicker>
		</div>
	);
}
