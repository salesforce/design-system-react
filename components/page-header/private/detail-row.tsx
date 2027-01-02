/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

import type { ReactElement } from 'react';
import classnames from 'classnames';
import DetailBlock from './detail-block';
import type { PageHeaderDetailRowProps } from '../types';

const displayName = 'PageHeaderDetailRow';

const renderDetails = ({ children, details }: PageHeaderDetailRowProps) => {
	if (children !== undefined) {
		return children;
	}

	if (details) {
		return details.map((detail, i) => {
			const key = detail.id ?? `page-header-detail-block-${i}`;

			return (
				<DetailBlock
					key={key}
					flavor={detail.flavor}
					label={detail.label}
					content={detail.content}
					truncate={detail.truncate}
				/>
			);
		});
	}

	return null;
};

function DetailRow(props: PageHeaderDetailRowProps): ReactElement {
	const classes = classnames('slds-page-header__detail-row', props.className);

	return <ul className={classes}>{renderDetails(props)}</ul>;
}

DetailRow.displayName = displayName;

export default DetailRow;
