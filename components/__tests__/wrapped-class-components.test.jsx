/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// SimpleDataTable, SplitViewListbox and ListItem are function components that
// render a private class. A consumer `ref` must not get the class instance, so
// the class can become a function later with no change for consumers.
import { createRef } from 'react';
import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';

import IconSettings from '../icon-settings';
import SimpleDataTable from '../simple-data-table';
import SimpleDataTableColumn from '../simple-data-table/column';
import SplitViewListbox from '../split-view/listbox';
import { ListItem } from '../menu-dropdown';

describe('wrapped class components', () => {
	it('SimpleDataTable does not give a ref the class instance', () => {
		const ref = createRef();
		const { container } = render(
			<SimpleDataTable id="table" items={[{ id: '1', name: 'One' }]} ref={ref}>
				<SimpleDataTableColumn label="Name" property="name" />
			</SimpleDataTable>
		);
		expect(container.querySelector('table')).not.toBeNull();
		expect(ref.current).toBeNull();
	});

	it('SplitViewListbox does not give a ref the class instance', () => {
		const ref = createRef();
		const { container } = render(
			<IconSettings iconPath="/assets/icons">
				<SplitViewListbox
					options={[{ id: '1', label: 'One' }]}
					selection={[]}
					ref={ref}
				/>
			</IconSettings>
		);
		expect(container.querySelector('[role="listbox"]')).not.toBeNull();
		expect(ref.current).toBeNull();
	});

	it('ListItem does not give a ref the class instance', () => {
		const ref = createRef();
		const { container } = render(
			<ul>
				<ListItem
					id="one"
					index={0}
					label="One"
					onSelect={() => {}}
					ref={ref}
				/>
			</ul>
		);
		expect(container.querySelector('li')).not.toBeNull();
		expect(ref.current).toBeNull();
	});
});
