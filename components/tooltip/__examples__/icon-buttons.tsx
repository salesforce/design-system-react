import { Button, ButtonGroup, Tooltip } from '@salesforce/design-system-react';

export default function TooltipIconButtons() {
	return (
		<ButtonGroup variant="list">
			<Tooltip
				content="Edit this record"
				align="bottom"
				variant="list-item"
				trigger={
					<Button
						assistiveText={{ icon: 'Edit' }}
						iconCategory="utility"
						iconName="edit"
						iconVariant="border"
						variant="icon"
					/>
				}
			/>
			<Tooltip
				content="Delete this record"
				align="bottom"
				variant="list-item"
				trigger={
					<Button
						assistiveText={{ icon: 'Delete' }}
						iconCategory="utility"
						iconName="delete"
						iconVariant="border"
						variant="icon"
					/>
				}
			/>
			<Tooltip
				content="Refresh data"
				align="bottom"
				variant="list-item"
				trigger={
					<Button
						assistiveText={{ icon: 'Refresh' }}
						iconCategory="utility"
						iconName="refresh"
						iconVariant="border"
						variant="icon"
					/>
				}
			/>
		</ButtonGroup>
	);
}
