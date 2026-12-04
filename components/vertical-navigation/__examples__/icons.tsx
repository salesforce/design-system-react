import { useState } from 'react';
import VerticalNavigation, {
	type NavigationCategory,
} from '@salesforce/design-system-react/components/vertical-navigation';
import Icon from '@salesforce/design-system-react/components/icon';

const categories: NavigationCategory[] = [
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
				icon: <Icon category="utility" name="open_folder" size="x-small" />,
			},
			{
				id: 'shared_folders',
				label: 'Shared with Me',
				icon: <Icon category="utility" name="open_folder" size="x-small" />,
			},
			{ id: 'all_folders', label: 'All Folders' },
		],
	},
];

export default function VerticalNavigationIcons() {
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
