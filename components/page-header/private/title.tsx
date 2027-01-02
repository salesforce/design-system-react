/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import type { ReactElement } from 'react';
import classnames from 'classnames';

import type { PageHeaderTitleProps } from '../types';

import Label from './label';

const displayName = 'PageHeaderTitle';

function Title({
	align,
	className,
	content,
	label,
	truncate = true,
}: PageHeaderTitleProps): ReactElement | null {
	// `0` is a valid title; a missing, empty or boolean one renders nothing
	if (content == null || content === '' || typeof content === 'boolean')
		return null;

	const classes = classnames('slds-page-header__title', className, {
		'slds-truncate': truncate,
		[`slds-align-${align}`]: align,
	});

	return (
		<div className="slds-page-header__name-title">
			<h1>
				<Label content={label} />
				<span
					className={classes}
					title={
						typeof content === 'string' || typeof content === 'number'
							? String(content)
							: undefined
					}
				>
					{content}
				</span>
			</h1>
		</div>
	);
}

Title.displayName = displayName;

export default Title;
