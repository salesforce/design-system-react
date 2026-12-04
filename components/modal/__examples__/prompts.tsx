import { useState } from 'react';
import Button from '@salesforce/design-system-react/components/button';
import Modal, {
	type ModalPrompt,
} from '@salesforce/design-system-react/components/modal';

const PROMPTS: { prompt: ModalPrompt; heading: string; text: string }[] = [
	{
		prompt: 'error',
		heading: 'Service Unavailable',
		text: 'The service you are trying to reach is unavailable. Restart the application or contact your administrator.',
	},
	{
		prompt: 'warning',
		heading: 'Warning',
		text: 'You are about to leave this page. Any unsaved changes will be lost.',
	},
	{
		prompt: 'success',
		heading: 'Success!',
		text: 'Your changes have been saved successfully.',
	},
	{
		prompt: 'info',
		heading: 'Information',
		text: 'This feature requires additional configuration.',
	},
];

// A prompt is a modal with a colored header for a notification. Without a
// close button (`disableClose`), the footer button is the way to close it.
const Prompts = () => {
	const [open, setOpen] = useState<ModalPrompt>();
	const close = () => setOpen(undefined);
	return (
		<div className="slds-button-group-row">
			{PROMPTS.map(({ prompt }) => (
				<Button
					key={prompt}
					label={`Open ${prompt} prompt`}
					onClick={() => setOpen(prompt)}
				/>
			))}
			{PROMPTS.map(({ prompt, heading, text }) => (
				<Modal
					key={prompt}
					disableClose
					footer={<Button label="Got it" onClick={close} />}
					heading={heading}
					isOpen={open === prompt}
					onRequestClose={close}
					prompt={prompt}
				>
					<div className="slds-p-around_medium">{text}</div>
				</Modal>
			))}
		</div>
	);
};

export default Prompts;
