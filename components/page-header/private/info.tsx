/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import classnames from 'classnames';

import type { PageHeaderInfoProps } from '../types';

const displayName = 'PageHeaderInfo';

const Info = (props: PageHeaderInfoProps) => {
	if (!props.content) return null;

	// A JavaScript caller can still pass the camelCase names of 0.10.x
	const variant: string | undefined = props.variant;
	const classes = classnames(
		{
			'slds-page-header__name-meta': variant === 'base',
			'slds-page-header__meta-text':
				variant === 'object-home' ||
				variant === 'objectHome' ||
				variant === 'related-list' ||
				variant === 'relatedList',
		},
		props.className
	);

	if (typeof props.content === 'string') {
		return <p className={classes}>{props.content}</p>;
	}

	return <div className={classes}>{props.content}</div>;
};

Info.displayName = displayName;

export default Info;
