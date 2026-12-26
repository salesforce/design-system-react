/* Copyright (c) 2015-present, salesforce.com, inc. All rights reserved */
/* Licensed under BSD 3-Clause - see LICENSE.txt or git.io/sfdc-license */

// Type-level regression tests, checked by `npm run typecheck`. Each
// `@ts-expect-error` fails the build if the line below it stops erroring.

import TrialBar from '../index';
import TrialBarDropdown from '../dropdown';

export const dropdown = <TrialBarDropdown label="Actions" options={[]} />;

export const inverseIgnored = (
	// @ts-expect-error the dropdown is always inverse
	<TrialBarDropdown label="Actions" inverse={false} options={[]} />
);

export const triggerIgnored = (
	// @ts-expect-error the dropdown renders its own trigger
	<TrialBarDropdown label="Actions" trigger={<button />} options={[]} />
);

export const timeLeftAfter = (
	<TrialBar labels={{ timeLeft: '30', timeLeftAfter: 'days left in trial' }} />
);

export const removedTimeLeftUnit = (
	<TrialBar
		// @ts-expect-error 11.0.0 removed `labels.timeLeftUnit`; use `labels.timeLeftAfter`
		labels={{ timeLeft: '30', timeLeftUnit: 'days' }}
	/>
);

export const removedTimeLeftUnitAfter = (
	<TrialBar
		// @ts-expect-error 11.0.0 removed `labels.timeLeftUnitAfter`; use `labels.timeLeftAfter`
		labels={{ timeLeft: '30', timeLeftUnitAfter: 'remaining' }}
	/>
);

export const removedOnRenderActions = (
	// @ts-expect-error 11.0.0 removed `onRenderActions`; use `actions`
	<TrialBar onRenderActions={() => <button />} />
);
