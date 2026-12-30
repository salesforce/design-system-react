import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Solution from './Solution';

it('opens the icon-only menu and reports the chosen item', async () => {
	const user = userEvent.setup();
	render(<Solution />);
	const trigger = screen.getByRole('button', { name: 'More actions' });
	// Icon-only: an icon, and no text but the assistive text.
	expect(trigger.querySelector('svg')).not.toBeNull();
	const visible = trigger.cloneNode(true) as HTMLElement;
	visible
		.querySelectorAll('.slds-assistive-text')
		.forEach((node) => node.remove());
	expect(visible.textContent?.trim()).toBe('');
	await user.click(trigger);
	await user.click(await screen.findByRole('menuitem', { name: 'Edit' }));
	expect(screen.getByText('Chose: Edit')).toBeInTheDocument();
	await user.click(screen.getByRole('button', { name: 'More actions' }));
	await user.click(await screen.findByRole('menuitem', { name: 'Delete' }));
	expect(screen.getByText('Chose: Delete')).toBeInTheDocument();
});
