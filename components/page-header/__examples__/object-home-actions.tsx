import {
	Button,
	ButtonGroup,
	Icon,
	PageHeader,
	PageHeaderControl,
} from '@salesforce/design-system-react';

export default function ObjectHomeActions() {
	return (
		<PageHeader
			variant="object-home"
			icon={<Icon category="standard" name="opportunity" size="large" />}
			title="Opportunities"
			info="10 items • Updated 13 minutes ago"
			actions={
				<PageHeaderControl>
					<ButtonGroup>
						<Button label="New" variant="neutral" />
						<Button label="Import" variant="neutral" />
					</ButtonGroup>
				</PageHeaderControl>
			}
			controls={
				<PageHeaderControl>
					<ButtonGroup>
						<Button
							assistiveText={{ icon: 'Chart' }}
							iconCategory="utility"
							iconName="chart"
							iconVariant="border"
							variant="icon"
						/>
						<Button
							assistiveText={{ icon: 'Filter List' }}
							iconCategory="utility"
							iconName="filterList"
							iconVariant="border"
							variant="icon"
						/>
					</ButtonGroup>
				</PageHeaderControl>
			}
		/>
	);
}
