import { render, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';

import EditDialog from '../edit-dialog';
import IconSettings from '../../icon-settings';

describe('EditDialog', () => {
	it("calls a consumer's onOpen, onRequestClose and onClose", async () => {
		const onOpen = vi.fn();
		const onRequestClose = vi.fn();
		const onClose = vi.fn();
		const { container } = render(
			<IconSettings iconPath="/assets/icons">
				<EditDialog
					id="edit-dialog"
					body="Body"
					onOpen={onOpen}
					onRequestClose={onRequestClose}
					onClose={onClose}
				/>
			</IconSettings>
		);
		const trigger = container.querySelector('#edit-dialog');

		fireEvent.click(trigger);
		expect(document.querySelector('#edit-dialog-popover')).toBeInTheDocument();
		// Let the open settle, as it does between two user clicks
		await waitFor(() => expect(onOpen).toHaveBeenCalledTimes(1));

		fireEvent.click(trigger);
		expect(onRequestClose).toHaveBeenCalledTimes(1);
		expect(onRequestClose.mock.calls[0][1]).toEqual({
			trigger: 'triggerClick',
		});
		expect(
			document.querySelector('#edit-dialog-popover')
		).not.toBeInTheDocument();
		expect(onClose).toHaveBeenCalledTimes(1);
	});
});
