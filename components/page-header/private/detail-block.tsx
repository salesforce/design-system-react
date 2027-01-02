/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

/* eslint-disable jsx-a11y/no-noninteractive-tabindex */

import type { ReactElement } from 'react';
import classnames from 'classnames';

import type { PageHeaderDetailBlockProps } from '../types';

const displayName = 'PageHeaderDetailRow';

function DetailBlock({
	className,
	content = '',
	flavor,
	label = '',
	truncate = true,
}: PageHeaderDetailBlockProps): ReactElement {
	const classes = classnames('slds-page-header__detail-block', className, {
		[`slds-size_${flavor}`]: flavor,
	});

	return (
		<li className={classes}>
			{typeof label === 'string' ? (
				<div
					className={classnames('slds-text-title', {
						'slds-truncate': truncate,
					})}
					title={label}
				>
					{label}
				</div>
			) : (
				label
			)}
			{typeof content === 'string' ? (
				<div
					className={classnames({ 'slds-truncate': truncate })}
					title={content}
				>
					{content}
				</div>
			) : (
				content
			)}
		</li>
	);
}

DetailBlock.displayName = displayName;

export default DetailBlock;
