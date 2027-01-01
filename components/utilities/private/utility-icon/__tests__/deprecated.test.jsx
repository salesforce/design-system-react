/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import { describe, it, expect, vi, afterEach } from 'vitest';
import { render } from '@testing-library/react';

import { UtilityIcon, SLDSUtilityIcon, Icon } from '../../../../index';
import IconSettings from '../../../../icon-settings';

const renderInSettings = (ui) =>
	render(<IconSettings iconPath="/assets/icons">{ui}</IconSettings>);

describe('root UtilityIcon export (deprecated)', () => {
	afterEach(() => {
		vi.restoreAllMocks();
	});

	it('renders the sprite icon and warns once', () => {
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
		const { container } = renderInSettings(
			<>
				<UtilityIcon name="close" category="utility" />
				<SLDSUtilityIcon name="add" category="utility" />
			</>
		);

		const uses = container.querySelectorAll('svg use');
		expect(uses).toHaveLength(2);
		expect(uses[0]).toHaveAttribute(
			'href',
			'/assets/icons/utility-sprite/svg/symbols.svg#close'
		);
		expect(warn).toHaveBeenCalledTimes(1);
		expect(warn.mock.calls[0][0]).toContain(
			'`UtilityIcon` is internal and is removed from the package root in 11.0.0. Use `Icon`.'
		);
	});

	it('does not warn when a component renders the internal UtilityIcon', () => {
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
		renderInSettings(
			<Icon
				category="utility"
				name="close"
				assistiveText={{ label: 'Close' }}
			/>
		);
		expect(warn).not.toHaveBeenCalled();
	});
});
