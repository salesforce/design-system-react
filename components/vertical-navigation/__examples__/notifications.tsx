import { useState } from 'react';
import {
	Badge,
	VerticalNavigation,
	type VerticalNavigationCategory,
} from '@salesforce/design-system-react';

const categories: VerticalNavigationCategory[] = [
	{
		id: 'reports',
		label: 'Reports',
		items: [
			{ id: 'recent_reports', label: 'Recent' },
			{ id: 'my_reports', label: 'Created by Me' },
			{ id: 'private_reports', label: 'Private Reports' },
			{ id: 'public_reports', label: 'Public Reports' },
			{ id: 'all_reports', label: 'All Reports' },
		],
	},
	{
		id: 'folders',
		label: 'Folders',
		items: [
			{
				id: 'my_folders',
				label: 'Created by Me',
				notificationBadge: <Badge content="3" id="notification-badge" />,
			},
			{ id: 'shared_folders', label: 'Shared with Me' },
			{ id: 'all_folders', label: 'All Folders' },
		],
	},
];

export default function VerticalNavigationNotifications() {
	const [selectedId, setSelectedId] = useState<string | null>('recent_reports');

	return (
		<div style={{ width: '320px' }}>
			<VerticalNavigation
				id="sample-navigation"
				categories={categories}
				selectedId={selectedId}
				onSelect={(event, { item }) => setSelectedId(item.id)}
			/>
		</div>
	);
}
