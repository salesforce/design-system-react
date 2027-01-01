import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Solution from './Solution';

it('validates the email on blur and enables Submit when the form is valid', async () => {
	const user = userEvent.setup();
	render(<Solution />);
	const email = screen.getByLabelText(/Email/);
	const submit = screen.getByRole('button', { name: 'Submit' });
	expect(submit).toBeDisabled();
	expect(screen.queryByText('Enter a valid email')).not.toBeInTheDocument();

	await user.type(email, 'not-an-email');
	await user.tab();
	expect(screen.getByText('Enter a valid email')).toBeInTheDocument();

	await user.clear(email);
	await user.type(email, 'ada@example.com');
	await user.tab();
	expect(screen.queryByText('Enter a valid email')).not.toBeInTheDocument();
	expect(email).toHaveValue('ada@example.com');
	expect(submit).toBeDisabled();

	await user.click(
		screen.getByRole('checkbox', { name: /I agree to the terms/ })
	);
	expect(
		screen.getByRole('checkbox', { name: /I agree to the terms/ })
	).toBeChecked();
	expect(submit).toBeEnabled();

	await user.click(submit);
	expect(screen.getByText('Thanks!')).toBeInTheDocument();
});
