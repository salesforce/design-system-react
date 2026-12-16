/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// Type-level regression tests, checked by `npm run typecheck`. Each
// `@ts-expect-error` fails the build if the line below it stops erroring.

import Toast from '../index';

export const closeButtonText = (
	<Toast
		assistiveText={{ closeButton: 'Dismiss' }}
		labels={{ heading: 'Saved' }}
	/>
);

export const closeButtonNode = (
	<Toast
		// @ts-expect-error the close button text is a string (its `title`)
		assistiveText={{ closeButton: <span>Dismiss</span> }}
		labels={{ heading: 'Saved' }}
	/>
);
