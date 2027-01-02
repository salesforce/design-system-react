/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';

import {
	DirectionSettings,
	SLDSDirectionSettings,
	DirectionSettingsContext,
	Icon,
	IconSettings,
	MenuDropdown,
	// eslint-disable-next-line camelcase -- the deprecated alias under test
	UNSAFE_DirectionSettings,
} from '../../index';
import UNSAFE_DirectionSettingsFromPath from '../../utilities/UNSAFE_direction';
import useDirection from '../private/use-direction';
import Portal from '../../utilities/private/dialog/portal';

const ShowDirection = () => (
	<span data-testid="direction">{useDirection()}</span>
);

const directionText = () => screen.getByTestId('direction').textContent;

const sprite = (container) =>
	container.querySelector('svg use').getAttribute('href');

const RtlIcon = () => (
	<Icon assistiveText={{ label: 'Back' }} category="utility" name="back" />
);

describe('DirectionSettings', () => {
	afterEach(() => {
		vi.restoreAllMocks();
	});

	it('is ltr with no provider', () => {
		render(<ShowDirection />);
		expect(directionText()).toBe('ltr');
	});

	it('provides rtl to its children', () => {
		render(
			<DirectionSettings direction="rtl">
				<ShowDirection />
			</DirectionSettings>
		);
		expect(directionText()).toBe('rtl');
	});

	it('defaults to ltr', () => {
		render(
			<DirectionSettings>
				<ShowDirection />
			</DirectionSettings>
		);
		expect(directionText()).toBe('ltr');
	});

	it('exports the SLDS alias and the context from the root', () => {
		expect(SLDSDirectionSettings).toBe(DirectionSettings);
		render(
			<DirectionSettings direction="rtl">
				<DirectionSettingsContext.Consumer>
					{(value) => <span data-testid="direction">{value}</span>}
				</DirectionSettingsContext.Consumer>
			</DirectionSettings>
		);
		expect(directionText()).toBe('rtl');
	});

	it('flips only the subtree of a nested rtl provider', () => {
		render(
			<DirectionSettings direction="ltr">
				<span data-testid="outer">
					<DirectionSettingsContext.Consumer>
						{(value) => value}
					</DirectionSettingsContext.Consumer>
				</span>
				<DirectionSettings direction="rtl">
					<ShowDirection />
				</DirectionSettings>
			</DirectionSettings>
		);
		expect(screen.getByTestId('outer').textContent).toBe('ltr');
		expect(directionText()).toBe('rtl');
	});

	describe('icons', () => {
		it('use symbols.svg in ltr', () => {
			const { container } = render(
				<IconSettings iconPath="/assets/icons">
					<RtlIcon />
				</IconSettings>
			);
			expect(sprite(container)).toBe(
				'/assets/icons/utility-sprite/svg/symbols.svg#back'
			);
		});

		it('use symbols-rtl.svg in rtl', () => {
			const { container } = render(
				<IconSettings iconPath="/assets/icons">
					<DirectionSettings direction="rtl">
						<RtlIcon />
					</DirectionSettings>
				</IconSettings>
			);
			expect(sprite(container)).toBe(
				'/assets/icons/utility-sprite/svg/symbols-rtl.svg#back'
			);
		});
	});

	describe('portal node', () => {
		const portalNodes = () =>
			document.body.querySelectorAll('.design-system-react-portal');

		it('has no dir in ltr', async () => {
			render(
				<Portal>
					<span>LTR popup</span>
				</Portal>
			);
			await screen.findByText('LTR popup');
			expect(portalNodes()[0]).not.toHaveAttribute('dir');
		});

		it('has dir="rtl" inside an rtl provider', async () => {
			render(
				<DirectionSettings direction="rtl">
					<Portal>
						<span>RTL popup</span>
					</Portal>
				</DirectionSettings>
			);
			await screen.findByText('RTL popup');
			expect(portalNodes()[0]).toHaveAttribute('dir', 'rtl');
		});

		it('removes dir when the direction changes to ltr', async () => {
			const { rerender } = render(
				<DirectionSettings direction="rtl">
					<Portal>
						<span>Popup</span>
					</Portal>
				</DirectionSettings>
			);
			await screen.findByText('Popup');
			expect(portalNodes()[0]).toHaveAttribute('dir', 'rtl');
			rerender(
				<DirectionSettings direction="ltr">
					<Portal>
						<span>Popup</span>
					</Portal>
				</DirectionSettings>
			);
			expect(portalNodes()[0]).not.toHaveAttribute('dir');
		});

		it('mirrors the menu of a dropdown in a nested rtl region only', async () => {
			const menu = (id) => (
				<MenuDropdown
					id={id}
					isOpen
					label={id}
					menuPosition="overflowBoundaryElement"
					options={[{ label: `${id} item`, value: 'a' }]}
				/>
			);
			render(
				<IconSettings iconPath="/assets/icons">
					{menu('ltr-menu')}
					<DirectionSettings direction="rtl">
						<div dir="rtl">{menu('rtl-menu')}</div>
					</DirectionSettings>
				</IconSettings>
			);
			const portalOf = async (text) =>
				(await screen.findByText(text)).closest('.design-system-react-portal');
			await waitFor(async () => {
				expect(await portalOf('rtl-menu item')).toHaveAttribute('dir', 'rtl');
			});
			expect(await portalOf('ltr-menu item')).not.toHaveAttribute('dir');
		});
	});
});

describe('UNSAFE_DirectionSettings (deprecated)', () => {
	afterEach(() => {
		vi.restoreAllMocks();
	});

	it('is the same object at the root and at its path', () => {
		// eslint-disable-next-line camelcase
		expect(UNSAFE_DirectionSettings).toBe(UNSAFE_DirectionSettingsFromPath);
	});

	it('Provider provides the direction and warns once', () => {
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
		render(
			<>
				{/* eslint-disable-next-line @typescript-eslint/no-deprecated, react/jsx-pascal-case */}
				<UNSAFE_DirectionSettings.Provider value="rtl">
					<ShowDirection />
				</UNSAFE_DirectionSettings.Provider>
				{/* eslint-disable-next-line @typescript-eslint/no-deprecated, react/jsx-pascal-case */}
				<UNSAFE_DirectionSettings.Provider value="rtl">
					<span />
				</UNSAFE_DirectionSettings.Provider>
			</>
		);
		expect(directionText()).toBe('rtl');
		expect(warn).toHaveBeenCalledTimes(1);
		expect(warn.mock.calls[0][0]).toContain(
			'The `UNSAFE_DirectionSettings` export is deprecated. Use `<DirectionSettings direction>`'
		);
	});

	it('Consumer reads DirectionSettings', () => {
		render(
			<DirectionSettings direction="rtl">
				{/* eslint-disable-next-line @typescript-eslint/no-deprecated, react/jsx-pascal-case */}
				<UNSAFE_DirectionSettings.Consumer>
					{(value) => <span data-testid="direction">{value}</span>}
				</UNSAFE_DirectionSettings.Consumer>
			</DirectionSettings>
		);
		expect(directionText()).toBe('rtl');
	});
});
