import { useState } from 'react';
import { Button, Tooltip } from '@salesforce/design-system-react';

export default function TooltipControlled() {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<div>
			<div style={{ marginBottom: '20px' }}>
				<Button
					label={isOpen ? 'Hide Tooltip' : 'Show Tooltip'}
					onClick={() => setIsOpen(!isOpen)}
				/>
			</div>
			<Tooltip
				content="Sit nulla est ex deserunt exercitation anim occaecat. Nostrud ullamco deserunt aute id consequat veniam incididunt duis in sint irure nisi."
				isOpen={isOpen}
				align="bottom"
				onRequestOpen={() => setIsOpen(true)}
				onRequestClose={() => setIsOpen(false)}
				trigger={<Button label="Controlled Tooltip" />}
			/>
		</div>
	);
}
