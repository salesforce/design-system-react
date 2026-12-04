import { useState } from 'react';

import Tabs from '@salesforce/design-system-react/components/tabs';
import TabsPanel from '@salesforce/design-system-react/components/tabs/panel';

export default function TabsScoped() {
	// Tabs is controlled: keep the selected `value` in state and update it in `onSelect`.
	const [value, setValue] = useState('item-one');

	return (
		<Tabs
			id="tabs-example-scoped"
			onSelect={(event, data) => setValue(data.value)}
			value={value}
			variant="scoped"
		>
			<TabsPanel label="Item One" value="item-one">
				Item One Content
			</TabsPanel>
			<TabsPanel label="Item Two" value="item-two">
				Item Two Content
			</TabsPanel>
			<TabsPanel label="Item Three" value="item-three">
				Item Three Content
			</TabsPanel>
			<TabsPanel disabled label="Disabled" value="disabled">
				Disabled Content
			</TabsPanel>
		</Tabs>
	);
}
