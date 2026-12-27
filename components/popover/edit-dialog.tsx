/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// # Edit Dialog Popver Component

// ### React
import React, { type ReactNode } from 'react';
import assign from 'lodash.assign';

import { POPOVER_EDIT_DIALOG } from '../../utilities/constants';

import Button from '../button';
import Popover, { type PopoverProps } from './index';
import type { PopoverBaseProps, PopoverLabelProps } from './popover';

export interface EditDialogLabels {
	/** text for Cancel button */
	cancel?: ReactNode;
	/** text for Save button */
	save?: ReactNode;
}

interface EditDialogOwnProps {
	/**
	 * The trigger element. Defaults to an edit button when not provided.
	 */
	children?: ReactNode;
	/**
	 * Disables the edit dialog and prevents clicking it.
	 */
	disabled?: boolean;
	/**
	 * Passed to the default trigger button's `onClick`.
	 */
	handleOpen?: (event: React.MouseEvent) => void;
	/**
	 * By default, a unique ID will be created at render to support keyboard navigation, ARIA roles, and connect the popover to the triggering button. This ID will be applied to the triggering element. `${id}-popover`, `${id}-dialog-heading`, `${id}-dialog-body` are also created.
	 */
	id?: string;
	/**
	 * Set to true when inputs within the popover are modified.
	 */
	isModified?: boolean;
	/**
	 * **Text labels for internationalization**
	 * This object is merged with the default props object on every render.
	 * * `cancel`: text for Cancel button
	 * * `save`: text for Save button
	 */
	labels?: EditDialogLabels;
	/**
	 * This function is passed onto the cancel `Button`. Triggered when the trigger button is clicked.
	 */
	onCancel?: (event: React.MouseEvent) => void;
	/**
	 * This function is passed onto the save `Button`. Triggered when the trigger button is clicked.
	 */
	onSave?: (event: React.MouseEvent) => void;
	/**
	 * A `Popover` element. This popover will be cloned and additional props appended, if passed in.
	 */
	popover?: ReactNode;
	/**
	 * Ref to the outermost element, the `Popover` trigger wrapper `<div>`.
	 */
	ref?: React.Ref<HTMLDivElement>;
}

/**
 * Props for EditDialog: its own props, and the base-variant `Popover` props
 * it passes through. The trigger and id are typed above.
 */
export type EditDialogProps = EditDialogOwnProps &
	Omit<PopoverBaseProps, 'children' | 'disabled' | 'id' | 'body'> & {
		/** Content of the dialog, usually the form field to edit. Required. */
		body: PopoverBaseProps['body'];
	} & PopoverLabelProps;

const defaultProps: Pick<EditDialogOwnProps, 'labels'> = {
	labels: {
		cancel: 'Cancel',
		save: 'Save',
	},
};

function EditDialog(props: EditDialogProps): React.ReactElement {
	const { onCancel, onSave, ...restProps } = props;

	// A consumer's `onOpen`/`onClose`/`onRequestClose` (passed through to
	// Popover) still run: `restProps` holds them and Popover receives them.
	// trigger button will either be passed in children or defaults to an edit button.
	const children = props.children ? (
		props.children
	) : (
		<Button
			assistiveText={{ icon: 'Edit: Status' }}
			className="slds-button_reset"
			disabled={props.disabled}
			iconCategory="utility"
			iconClassName="slds-button__icon slds-button__icon_hint"
			iconName="edit"
			onClick={props.handleOpen}
			variant="icon"
			style={{ verticalAlign: 'middle' }}
		/>
	);

	const labels = assign({}, defaultProps.labels, props.labels);

	return (
		<Popover
			classNameFooter={[
				'slds-p-top_xxx-small',
				'slds-p-bottom_xx-small',
				'slds-p-right_large',
			]}
			classNameBody={['slds-p-bottom_xx-small']}
			footer={
				<div className="slds-text-align_right slds-text-align_right slds-p-bottom_x-small slds-p-right_xx-small">
					<Button label={labels.cancel} onClick={onCancel} />
					<Button
						disabled={!props.isModified}
						variant="brand"
						label={labels.save}
						onClick={onSave}
					/>
				</div>
			}
			styleFooter={{ borderTop: '0px' }}
			{...(restProps as unknown as PopoverProps)}
		>
			{children}
		</Popover>
	);
}

EditDialog.displayName = POPOVER_EDIT_DIALOG;

export default EditDialog;
