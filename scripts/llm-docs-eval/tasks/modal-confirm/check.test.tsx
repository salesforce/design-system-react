import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Settings } from '@salesforce/design-system-react';
import Solution from './Solution';

// As the quick start's entry file does.
beforeEach(() => {
	const app = document.createElement('div');
	app.id = 'root';
	document.body.appendChild(app);
	Settings.setAppElement(app);
});
afterEach(() => {
	document.getElementById('root')?.remove();
});

const renderApp = () =>
	render(<Solution />, { container: document.getElementById('root')! });

const open = async (user: ReturnType<typeof userEvent.setup>) => {
	await user.click(screen.getByRole('button', { name: 'Delete record' }));
	const dialog = await screen.findByRole('dialog', { name: 'Delete record?' });
	expect(
		within(dialog).getByText('This cannot be undone.')
	).toBeInTheDocument();
	return dialog;
};

const expectClosed = () =>
	waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());

it('Cancel closes the modal without deleting', async () => {
	const user = userEvent.setup();
	renderApp();
	const dialog = await open(user);
	await user.click(within(dialog).getByRole('button', { name: 'Cancel' }));
	await expectClosed();
	expect(screen.queryByText('Record deleted')).not.toBeInTheDocument();
});

it('Escape closes the modal without deleting', async () => {
	const user = userEvent.setup();
	renderApp();
	await open(user);
	await user.keyboard('{Escape}');
	await expectClosed();
	expect(screen.queryByText('Record deleted')).not.toBeInTheDocument();
});

it('Delete closes the modal and shows the result', async () => {
	const user = userEvent.setup();
	renderApp();
	const dialog = await open(user);
	await user.click(within(dialog).getByRole('button', { name: 'Delete' }));
	await expectClosed();
	expect(screen.getByText('Record deleted')).toBeInTheDocument();
});
