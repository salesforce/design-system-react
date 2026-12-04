import Button from '@salesforce/design-system-react/components/button';
import ButtonGroup from '@salesforce/design-system-react/components/button-group';
import Icon from '@salesforce/design-system-react/components/icon';
import PageHeader from '@salesforce/design-system-react/components/page-header';
import PageHeaderControl from '@salesforce/design-system-react/components/page-header/control';

export default function RecordHomeDetails() {
	return (
		<PageHeader
			variant="record-home"
			icon={<Icon category="standard" name="opportunity" size="large" />}
			title="Acme - 1,200 Widgets"
			label="Opportunity"
			details={[
				{ label: 'Account', content: 'Acme' },
				{ label: 'Amount', content: '$25,000.00' },
				{ label: 'Close Date', content: '11/30/2016' },
			]}
			actions={
				<PageHeaderControl>
					<ButtonGroup>
						<Button label="Follow" variant="neutral" />
						<Button label="Edit" variant="neutral" />
						<Button label="Delete" variant="neutral" />
					</ButtonGroup>
				</PageHeaderControl>
			}
		/>
	);
}
