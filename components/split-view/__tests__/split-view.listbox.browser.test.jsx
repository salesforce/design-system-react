import { render } from '@testing-library/react';
import { describe, it } from 'vitest';

import IconSettings from '../../icon-settings';
import SplitViewListbox, { SORT_OPTIONS } from '../listbox';
import { expectNoAxeViolations } from '../../__tests__/axe';

// axe on a listbox with a sorted header
describe('SplitViewListbox accessibility (browser)', () => {
	it('has no axe violations with sort enabled', async () => {
		const { container } = render(
			<IconSettings iconPath="/assets/icons">
				<SplitViewListbox
					options={[
						{ id: 'option1', label: 'Riley Shultz' },
						{ id: 'option2', label: 'Josh Smith' },
					]}
					selection={[]}
					labels={{ header: 'Name' }}
					assistiveText={{
						list: 'Contacts',
						sort: {
							sortedBy: 'Sorted by',
							descending: 'Descending',
							ascending: 'Ascending',
						},
					}}
					sortDirection={SORT_OPTIONS.DOWN}
					events={{ onSort: () => {}, onSelect: () => {} }}
				/>
			</IconSettings>
		);
		await expectNoAxeViolations(container);
	});
});
