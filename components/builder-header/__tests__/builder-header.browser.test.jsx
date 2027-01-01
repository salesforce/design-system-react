import { render, within } from '@testing-library/react';
import { describe, it, expect } from 'vitest';

import Button from '../../button';
import ButtonGroup from '../../button-group';
import IconSettings from '../../icon-settings';
import BuilderHeader from '../';
import BuilderHeaderToolbar from '../toolbar';
import { expectNoAxeViolations } from '../../__tests__/axe';

// axe on a toolbar with labelled button groups and an actions region
describe('BuilderHeader accessibility (browser)', () => {
	it('has no axe violations with a toolbar of labelled button groups', async () => {
		const { container } = render(
			<IconSettings iconPath="/assets/icons">
				<BuilderHeader
					assistiveText={{
						backIcon: 'Back',
						helpIcon: 'Help',
						icon: 'Builder',
					}}
					events={{ onClickBack: () => {}, onClickHelp: () => {} }}
					labels={{
						back: 'Back',
						help: 'Help',
						pageType: 'Page Type',
						title: 'App Name',
					}}
					style={{ position: 'relative' }}
				>
					<BuilderHeaderToolbar
						assistiveText={{ actions: 'Document Actions' }}
						actions={<Button label="Save" variant="brand" />}
					>
						<ButtonGroup label="Canvas Actions" id="canvas-actions">
							<Button
								assistiveText={{ icon: 'Undo' }}
								iconCategory="utility"
								iconName="undo"
								iconVariant="border"
								variant="icon"
							/>
							<Button
								assistiveText={{ icon: 'Redo' }}
								iconCategory="utility"
								iconName="redo"
								iconVariant="border"
								variant="icon"
							/>
						</ButtonGroup>
					</BuilderHeaderToolbar>
				</BuilderHeader>
			</IconSettings>
		);
		// axe reports an aria-label on a role-less div as "needs review" (not a
		// violation) when the div has text, so also assert the roles directly
		expect(
			within(container).getByRole('group', { name: 'Canvas Actions' })
		).toBeInTheDocument();
		expect(
			within(container).getByRole('group', { name: 'Document Actions' })
		).toBeInTheDocument();
		await expectNoAxeViolations(container);
	});
});
