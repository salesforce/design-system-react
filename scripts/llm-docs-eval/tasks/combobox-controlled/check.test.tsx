import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Solution from './Solution';

it('selects an account and shows it', async () => {
	const user = userEvent.setup();
	render(<Solution />);
	expect(screen.getByText('Selected: none')).toBeInTheDocument();
	await user.click(screen.getByRole('combobox', { name: 'Account' }));
	await user.click(await screen.findByRole('option', { name: /Acme/ }));
	expect(screen.getByText('Selected: Acme')).toBeInTheDocument();
	await user.click(screen.getByRole('combobox', { name: 'Account' }));
	await user.click(await screen.findByRole('option', { name: /Initech/ }));
	expect(screen.getByText('Selected: Initech')).toBeInTheDocument();
});
