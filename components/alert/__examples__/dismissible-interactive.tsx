import { useState } from 'react';
import Alert from '@salesforce/design-system-react/components/alert';

export default function AlertDismissibleInteractive() {
	const [isOpen, setIsOpen] = useState(true);

	if (!isOpen) {
		return (
			<button
				className="slds-button slds-button_neutral"
				onClick={() => setIsOpen(true)}
			>
				Show Alert
			</button>
		);
	}

	return (
		<Alert
			variant="warning"
			dismissible
			labels={{
				heading:
					'Click the X to dismiss this alert, then click the button to bring it back.',
			}}
			onRequestClose={() => setIsOpen(false)}
		/>
	);
}
