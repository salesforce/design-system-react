import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';

import Breadcrumb from '../';
import MenuDropdown from '../../menu-dropdown';
import IconSettings from '../../icon-settings';
import { expectNoAxeViolations, notActEnvironment } from '../../__tests__/axe';

const trail = [
	<a key="entity" href="#entity">
		Parent Entity
	</a>,
	<a key="record" href="#record">
		Parent Record Name
	</a>,
];

// axe on the open overflow menu, with real SLDS CSS. Breadcrumb puts the
// MenuDropdown in a list item of the trail and changes its icon, so the
// MenuDropdown test does not cover this markup. A closed menu isn't rendered.
describe('Breadcrumb accessibility (browser)', () => {
	notActEnvironment();

	it('has no axe violations while the overflow menu is open', async () => {
		render(
			<IconSettings iconPath="/assets/icons">
				<Breadcrumb
					id="record-trail"
					assistiveText={{ label: 'Record path' }}
					overflowDropdownMenu={
						<MenuDropdown
							assistiveText={{ icon: 'More breadcrumbs' }}
							isOpen
							onSelect={() => {}}
							options={[
								{ label: 'Accounts', value: 'A0' },
								{ label: 'Acme', value: 'B0' },
							]}
						/>
					}
					trail={trail}
				/>
			</IconSettings>
		);
		expect(
			screen.getByRole('navigation', { name: 'Record path' })
		).toBeInTheDocument();
		expect(screen.getByRole('menu')).toBeInTheDocument();
		await expectNoAxeViolations();
	});
});
