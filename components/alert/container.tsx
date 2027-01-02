/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// # Alert Container Component

import React, { type ReactNode } from 'react';
import classNames from '../../utilities/class-names';
import { ALERT_CONTAINER } from '../../utilities/constants';
import type { ClassNameValue } from '../../types/common';

export interface AlertContainerProps {
	/**
	 * CSS classes to be added to tag with `.slds-notify_alert`. Uses `classNames` [API](https://github.com/JedWatson/classnames).
	 */
	className?: ClassNameValue;
	/**
	 * Alert components
	 */
	children?: ReactNode;
}

/**
 * A fixed container for alert banners.
 */
function AlertContainer({
	className,
	children,
}: AlertContainerProps): React.ReactElement {
	return (
		<div className={classNames('slds-notify_container', className)}>
			{children}
		</div>
	);
}

AlertContainer.displayName = ALERT_CONTAINER;

export default AlertContainer;
