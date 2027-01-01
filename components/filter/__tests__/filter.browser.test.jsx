import { render, screen } from '@testing-library/react';
import { userEvent } from 'vitest/browser';
import { describe, it, expect } from 'vitest';

import Filter from '../';
import Combobox from '../../combobox';
import IconSettings from '../../icon-settings';
import { expectNoAxeViolations, notActEnvironment } from '../../__tests__/axe';

const options = [
	{ id: '1', label: 'All Products', value: 'all-products' },
	{ id: '2', label: 'All Wackamoles', value: 'all-wackamoles' },
];

// axe on the open filter popover, with real SLDS CSS. Filter builds its own
// trigger, popover heading and Done button around Popover, so the Popover
// test does not cover this markup. A closed popover isn't rendered.
describe('Filter accessibility (browser)', () => {
	notActEnvironment();

	it.each([
		['base', {}],
		['new', { isNew: true }],
		['permanent', { isPermanent: true }],
	])('%s: has no axe violations while open', async (name, props) => {
		render(
			<IconSettings iconPath="/assets/icons">
				<Filter
					id="show-me"
					property="Show Me"
					predicate="All Products"
					{...props}
				>
					<Combobox
						labels={{ label: 'Show Me', placeholder: 'Select record type' }}
						menuPosition="relative"
						options={options}
						selection={[options[0]]}
						variant="readonly"
					/>
				</Filter>
			</IconSettings>
		);
		await userEvent.click(screen.getByRole('button', { name: /Edit filter/ }));
		expect(await screen.findByRole('dialog')).toBeInTheDocument();
		await expectNoAxeViolations();
	});
});
