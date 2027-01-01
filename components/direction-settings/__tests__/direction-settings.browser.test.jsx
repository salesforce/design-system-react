/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import { render } from '@testing-library/react';
import { page, userEvent } from 'vitest/browser';
import { describe, it, expect, vi, beforeAll } from 'vitest';

import DirectionSettings from '..';
import IconSettings from '../../icon-settings';
import Icon from '../../icon';
import ColorPicker from '../../color-picker';
import Datepicker from '../../date-picker';
import MenuDropdown from '../../menu-dropdown';
import { notActEnvironment } from '../../__tests__/axe';

// Real keyboard focus, real layout and the real icon sprite: what RTL changes.
beforeAll(async () => {
	await page.viewport(1024, 768);
});

const Region = ({ direction, children }) => (
	<IconSettings iconPath="/assets/icons">
		<DirectionSettings direction={direction}>
			<div dir={direction} style={{ width: 600, margin: '40px 200px' }}>
				{children}
			</div>
		</DirectionSettings>
	</IconSettings>
);

describe('DirectionSettings (browser)', () => {
	notActEnvironment();

	describe('date picker arrow keys', () => {
		const focusedDay = () => document.activeElement.textContent.trim();

		it.each([
			['ltr', '{ArrowLeft}', '13'],
			['ltr', '{ArrowRight}', '15'],
			['rtl', '{ArrowLeft}', '15'],
			['rtl', '{ArrowRight}', '13'],
		])('%s: %s moves to day %s', async (direction, key, day) => {
			render(
				<Region direction={direction}>
					<Datepicker
						formatter={(date) =>
							date
								? `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`
								: ''
						}
						id="rtl-date-picker"
						labels={{ label: 'Date' }}
						onChange={() => {}}
						parser={(text) => new Date(text)}
						value={new Date(2024, 5, 14)}
					/>
				</Region>
			);
			// The calendar button moves focus to the selected day
			await userEvent.click(document.querySelector('.slds-input__icon_right'));
			await vi.waitFor(() => {
				expect(focusedDay()).toBe('14');
			});
			await userEvent.keyboard(key);
			await vi.waitFor(() => {
				expect(focusedDay()).toBe(day);
			});
		});
	});

	describe('color picker swatch arrow keys', () => {
		const swatches = () => [
			...document.querySelectorAll('.slds-color-picker__swatch-trigger'),
		];

		it.each([
			['ltr', '{ArrowRight}', 1],
			['ltr', '{ArrowLeft}', -1],
			['rtl', '{ArrowLeft}', 1],
			['rtl', '{ArrowRight}', -1],
		])('%s: %s moves focus by %i', async (direction, key, step) => {
			render(
				<Region direction={direction}>
					<ColorPicker
						events={{ onChange: () => {} }}
						id="rtl-color-picker"
						isOpen
						labels={{ label: 'Choose color' }}
						value=""
						variant="swatches"
					/>
				</Region>
			);
			const all = await vi.waitFor(() => {
				expect(swatches().length).toBeGreaterThan(2);
				return swatches();
			});
			// Start in the middle, so neither step wraps. The keys move from the
			// selected swatch, so select it first.
			const start = 2;
			await userEvent.click(all[start]);
			await vi.waitFor(() => {
				expect(document.activeElement).toBe(swatches()[start]);
			});
			await userEvent.keyboard(key);
			await vi.waitFor(() => {
				expect(document.activeElement).toBe(swatches()[start + step]);
			});
		});
	});

	describe('menu placement', () => {
		const rect = (el) => el.getBoundingClientRect();

		it.each(['absolute', 'overflowBoundaryElement'])(
			'%s: aligns the menu to the trigger start edge in ltr and its end edge in rtl',
			async (menuPosition) => {
				const renderMenu = (direction) =>
					render(
						<Region direction={direction}>
							<MenuDropdown
								id={`menu-${direction}`}
								isOpen
								label="Menu"
								menuPosition={menuPosition}
								options={[{ label: 'A long menu item label here', value: 'a' }]}
							/>
						</Region>
					);
				// One menu is open at a time. Until Dialog positions it, it has
				// `pointer-events: none`.
				const positioned = () =>
					vi.waitFor(() => {
						const menu = document.querySelector('.slds-dropdown');
						expect(menu).toBeTruthy();
						expect(menu.style.pointerEvents).not.toBe('none');
						return menu;
					});

				const ltr = renderMenu('ltr');
				const ltrMenu = await positioned();
				await vi.waitFor(() => {
					expect(
						Math.abs(
							rect(ltrMenu).left -
								rect(document.getElementById('menu-ltr')).left
						)
					).toBeLessThan(2);
				});
				ltr.unmount();

				renderMenu('rtl');
				const rtlMenu = await positioned();
				const trigger = document.getElementById('menu-rtl');
				await vi.waitFor(() => {
					expect(
						Math.abs(rect(rtlMenu).right - rect(trigger).right)
					).toBeLessThan(2);
				});
				expect(rect(rtlMenu).width).toBeGreaterThan(rect(trigger).width);
			}
		);
	});

	describe('icons', () => {
		// The test server serves the repo root, so point at the SLDS package
		const iconPath = '/node_modules/@salesforce-ux/design-system/assets/icons';

		it('load the symbols-rtl.svg sprite in rtl', async () => {
			render(
				<IconSettings iconPath={iconPath}>
					<DirectionSettings direction="rtl">
						<Icon
							assistiveText={{ label: 'Back' }}
							category="utility"
							name="back"
						/>
					</DirectionSettings>
				</IconSettings>
			);
			const href = document.querySelector('svg use').getAttribute('href');
			expect(href).toBe(`${iconPath}/utility-sprite/svg/symbols-rtl.svg#back`);
			const response = await fetch(href.split('#')[0]);
			expect(response.ok).toBe(true);
			expect(await response.text()).toContain('id="back"');
		});
	});
});
