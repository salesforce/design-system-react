import Button from '@salesforce/design-system-react/components/button';
import Card from '@salesforce/design-system-react/components/card';
import Icon from '@salesforce/design-system-react/components/icon';
import SimpleDataTable from '@salesforce/design-system-react/components/simple-data-table';
import SimpleDataTableColumn from '@salesforce/design-system-react/components/simple-data-table/column';
import SimpleDataTableHighlightCell from '@salesforce/design-system-react/components/simple-data-table/highlight-cell';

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
