import {
	Card,
	Icon,
	SimpleDataTable,
	SimpleDataTableColumn,
	SimpleDataTableHighlightCell,
} from '@salesforce/design-system-react';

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
		<SimpleDataTable id="SLDSSimpleDataTableExample-4" items={sampleItems}>
			<SimpleDataTableColumn label="Opportunity Name" property="name" truncate>
				<SimpleDataTableHighlightCell />
			</SimpleDataTableColumn>
		</SimpleDataTable>
	</Card>
);

export default CustomHeading;
