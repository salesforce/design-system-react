import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Solution from './Solution';

const names = () =>
	screen
		.getAllByRole('row')
		.slice(1)
		.map((row) => (row as HTMLTableRowElement).cells[0]?.textContent?.trim());

it('sorts by name, A to Z then Z to A', async () => {
	const user = userEvent.setup();
	render(<Solution />);
	expect(
		screen.getByRole('columnheader', { name: /Revenue/ })
	).toBeInTheDocument();
	expect(names()).toEqual(['Initech', 'Acme', 'Globex']);
	const header = screen.getByRole('columnheader', { name: /Name/ });
	const sort = () => within(header).getByRole('button');
	await user.click(sort());
	expect(names()).toEqual(['Acme', 'Globex', 'Initech']);
	await user.click(sort());
	expect(names()).toEqual(['Initech', 'Globex', 'Acme']);
});
