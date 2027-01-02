import { Card, Icon, SimpleDataTable } from '@salesforce/design-system-react';

const sampleItems = [
	{ id: '0', name: 'Cloudhub' },
	{ id: '1', name: 'Cloudhub + Anypoint Connectors' },
	{ id: '2', name: 'Cloud City' },
];

const CustomHeading = () => (
	<Card
		id="CustomHeadingCard"
		heading={
			<span style={{ color: 'var(--slds-g-color-brand-base-50, #0070d2)' }}>
				Custom Styled Heading
			</span>
		}
		icon={<Icon category="standard" name="document" size="small" />}
		footer="Card Footer"
	>
		<SimpleDataTable
			id="SLDSSimpleDataTableExample-4"
			items={sampleItems}
			columns={[
				{
					label: 'Opportunity Name',
					property: 'name',
					truncate: true,
					highlight: true,
				},
			]}
		/>
	</Card>
);

export default CustomHeading;
