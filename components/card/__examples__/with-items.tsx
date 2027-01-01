import {
	Button,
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

const WithItems = () => (
	<div className="slds-grid slds-grid_vertical">
		<Card
			id="ExampleCard"
			heading={`Related Items (${sampleItems.length})`}
			icon={<Icon category="standard" name="document" size="small" />}
			headerActions={<Button label="New" />}
			footer="Card Footer"
		>
			<SimpleDataTable id="SLDSSimpleDataTableExample-1" items={sampleItems}>
				<SimpleDataTableColumn
					label="Opportunity Name"
					property="name"
					truncate
				>
					<SimpleDataTableHighlightCell />
				</SimpleDataTableColumn>
			</SimpleDataTable>
		</Card>
	</div>
);

export default WithItems;
