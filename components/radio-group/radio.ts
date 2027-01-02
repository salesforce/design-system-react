// Alias of `Radio`, typed for use as a group child: the group derives
// `checked` from its `value` and injects `onChange`.
import type { ReactElement } from 'react';
import Radio, { type RadioGroupItemProps } from '../radio/index';

// eslint-disable-next-line @typescript-eslint/consistent-type-assertions -- RadioGroup clones each child with `checked` and `onChange`, so a group child omits props that Radio requires; a wrapper component would change the element type that RadioGroup matches
const GroupRadio = Radio as unknown as (
	props: RadioGroupItemProps
) => ReactElement;

export type { RadioGroupItemProps };

export default GroupRadio;
