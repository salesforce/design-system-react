import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';

import ButtonGroup from '../';
import Button from '../../button';
import MenuDropdown from '../../menu-dropdown';
import IconSettings from '../../icon-settings';
import { expectNoAxeViolations, notActEnvironment } from '../../__tests__/axe';

const options = [
	{ label: 'Undo', value: 'A0' },
	{ label: 'Redo', value: 'B0' },
	{ label: 'Activate', value: 'C0' },
];

// axe on the open more-actions menu, with real SLDS CSS. ButtonGroup changes
// the classes of a MenuDropdown in the last place, so the MenuDropdown test
// does not cover this markup. A closed menu isn't rendered.
describe('ButtonGroup accessibility (browser)', () => {
	notActEnvironment();

	it.each([
		['buttons', {}],
		['labeled', { labels: { label: 'Record actions' } }],
	])(
		'%s with a more-actions menu: has no axe violations while open',
		async (name, props) => {
			render(
				<IconSettings iconPath="/assets/icons">
					<ButtonGroup id="actions" {...props}>
						<Button label="Refresh" />
						<Button label="Edit" />
						<Button label="Save" />
						<MenuDropdown
							assistiveText={{ icon: 'More actions' }}
							buttonVariant="icon"
							iconCategory="utility"
							iconName="down"
							iconVariant="border-filled"
							id="actions-more"
							isOpen
							onSelect={() => {}}
							options={options}
						/>
					</ButtonGroup>
				</IconSettings>
			);
			expect(screen.getByRole('menu')).toBeInTheDocument();
			await expectNoAxeViolations();
		}
	);
});
