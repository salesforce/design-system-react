import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';

import Input from '../';
import Tooltip from '../../tooltip';
import IconSettings from '../../icon-settings';
import { expectNoAxeViolations, notActEnvironment } from '../../__tests__/axe';

// axe on the open field-level help tooltip, with real SLDS CSS. Input renders
// the tooltip trigger inside the label row, so the Tooltip test does not
// cover this markup. A closed tooltip isn't rendered.
describe('Input accessibility (browser)', () => {
	notActEnvironment();

	it.each([
		['field-level help', {}],
		['field-level help, required', { required: true }],
		[
			'field-level help, error',
			{ errorText: 'Enter an API key', required: true },
		],
	])('%s: has no axe violations while open', async (name, props) => {
		render(
			<IconSettings iconPath="/assets/icons">
				<Input
					id="api-key"
					label="API Key"
					fieldLevelHelpTooltip={
						<Tooltip
							align="top left"
							content="Your API key is in Settings > Developer > API Keys."
							id="api-key-help"
							isOpen
						/>
					}
					{...props}
				/>
			</IconSettings>
		);
		expect(screen.getByRole('tooltip')).toBeInTheDocument();
		await expectNoAxeViolations();
	});
});
