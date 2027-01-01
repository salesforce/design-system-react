/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import React from 'react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';

import List from '../list';
import ListItem from '../list-item';
import ListItemLabel from '../list-item-label';
import PrivateList from '../../utilities/private/menu-list';
import MenuDropdown, {
	ListItem as MenuDropdownListItem,
	ListItemLabel as MenuDropdownListItemLabel,
} from '../../menu-dropdown';

const options = [
	{ label: 'A', value: 'a' },
	{ label: 'B', value: 'b' },
];

const warnings = (warn) => warn.mock.calls.map(([message]) => message);

describe('components/menu-list subpaths (deprecated)', () => {
	afterEach(() => {
		vi.restoreAllMocks();
	});

	it('renders the list and warns once', () => {
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
		const ref = React.createRef();
		const { rerender } = render(
			<List ref={ref} options={options} getListItemId={(i) => `item-${i}`} />
		);
		rerender(
			<List ref={ref} options={options} getListItemId={(i) => `item-${i}`} />
		);

		expect(screen.getAllByRole('menuitem')).toHaveLength(2);
		expect(ref.current).toBeInstanceOf(PrivateList);
		expect(warnings(warn)).toEqual([
			expect.stringContaining(
				'`components/menu-list/list` is internal and is removed in 11.0.0. Use `MenuDropdown`.'
			),
		]);
	});

	it('renders the list item and its label, and warns once for each', () => {
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
		render(
			<ul>
				<ListItem
					id="item-0"
					index={0}
					label="A"
					onSelect={() => {}}
					labelRenderer={ListItemLabel}
				/>
				<ListItem
					id="item-1"
					index={1}
					label="B"
					onSelect={() => {}}
					labelRenderer={ListItemLabel}
				/>
			</ul>
		);

		expect(screen.getByRole('menuitem', { name: 'A' })).toBeInTheDocument();
		expect(warnings(warn)).toEqual([
			expect.stringContaining(
				'`components/menu-list/list-item` is removed in 11.0.0. Import `ListItem` from `components/menu-dropdown`.'
			),
			expect.stringContaining(
				'`components/menu-list/list-item-label` is removed in 11.0.0. Import `ListItemLabel` from `components/menu-dropdown`.'
			),
		]);
	});

	it('does not warn for MenuDropdown or its ListItem and ListItemLabel exports', () => {
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
		render(
			<>
				<MenuDropdown label="Menu" options={options} isOpen />
				<ul>
					<MenuDropdownListItem
						id="other-0"
						index={0}
						label="C"
						onSelect={() => {}}
						labelRenderer={MenuDropdownListItemLabel}
					/>
				</ul>
			</>
		);
		expect(warn).not.toHaveBeenCalled();
	});
});
