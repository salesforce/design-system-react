import { useState } from 'react';
import VisualPicker from '@salesforce/design-system-react/components/visual-picker';
import Radio from '@salesforce/design-system-react/components/radio';
import Checkbox from '@salesforce/design-system-react/components/checkbox';

export default function VisualPickerVertical() {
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
				vertical
				id="visual-picker-vertical-non-coverable-radio"
			>
				<Radio
					variant="visual-picker"
					id="visual-picker-vertical-non-coverable-radio-1"
					checked={radio === 'visual-picker-vertical-non-coverable-radio-1'}
					onChange={() =>
						setRadio('visual-picker-vertical-non-coverable-radio-1')
					}
					value="30"
					visualPickerFigure={
						<span>
							<span className="slds-text-heading_medium slds-m-bottom_x-small">
								Item Text
							</span>
							<span className="slds-text-title">
								Some optional item description to help the user better
								understand what this option is about.
							</span>
						</span>
					}
				/>
				<Radio
					variant="visual-picker"
					id="visual-picker-vertical-non-coverable-radio-2"
					checked={radio === 'visual-picker-vertical-non-coverable-radio-2'}
					onChange={() =>
						setRadio('visual-picker-vertical-non-coverable-radio-2')
					}
					value="150"
					visualPickerFigure={
						<span>
							<span className="slds-text-heading_medium slds-m-bottom_x-small">
								Item Text
							</span>
							<span className="slds-text-title">
								Some optional item description to help the user better
								understand what this option is about.
							</span>
						</span>
					}
				/>
				<Radio
					variant="visual-picker"
					id="visual-picker-vertical-non-coverable-radio-3"
					checked={radio === 'visual-picker-vertical-non-coverable-radio-3'}
					onChange={() =>
						setRadio('visual-picker-vertical-non-coverable-radio-3')
					}
					disabled
					value="300"
					visualPickerFigure={
						<span>
							<span className="slds-text-heading_medium slds-m-bottom_x-small">
								Item Text
							</span>
							<span className="slds-text-title">
								Some optional item description to help the user better
								understand what this option is about.
							</span>
						</span>
					}
				/>
			</VisualPicker>
			<hr />
			<h1>Checkbox</h1>
			<VisualPicker
				label="Please Select Any One"
				vertical
				id="visual-picker-vertical-non-coverable-checkbox"
			>
				<Checkbox
					variant="visual-picker"
					id="visual-picker-vertical-non-coverable-checkbox-1"
					checked={
						!!checkboxes['visual-picker-vertical-non-coverable-checkbox-1']
					}
					onChange={handleCheckboxChange(
						'visual-picker-vertical-non-coverable-checkbox-1'
					)}
					visualPickerFigure={
						<span>
							<span className="slds-text-heading_medium slds-m-bottom_x-small">
								Item Text
							</span>
							<span className="slds-text-title">
								Some optional item description to help the user better
								understand what this option is about.
							</span>
						</span>
					}
				/>
				<Checkbox
					variant="visual-picker"
					id="visual-picker-vertical-non-coverable-checkbox-2"
					checked={
						!!checkboxes['visual-picker-vertical-non-coverable-checkbox-2']
					}
					onChange={handleCheckboxChange(
						'visual-picker-vertical-non-coverable-checkbox-2'
					)}
					visualPickerFigure={
						<span>
							<span className="slds-text-heading_medium slds-m-bottom_x-small">
								Item Text
							</span>
							<span className="slds-text-title">
								Some optional item description to help the user better
								understand what this option is about.
							</span>
						</span>
					}
				/>
				<Checkbox
					variant="visual-picker"
					id="visual-picker-vertical-non-coverable-checkbox-3"
					checked={
						!!checkboxes['visual-picker-vertical-non-coverable-checkbox-3']
					}
					onChange={handleCheckboxChange(
						'visual-picker-vertical-non-coverable-checkbox-3'
					)}
					disabled
					visualPickerFigure={
						<span>
							<span className="slds-text-heading_medium slds-m-bottom_x-small">
								Item Text
							</span>
							<span className="slds-text-title">
								Some optional item description to help the user better
								understand what this option is about.
							</span>
						</span>
					}
				/>
			</VisualPicker>
		</div>
	);
}
