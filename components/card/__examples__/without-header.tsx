import Card from '@salesforce/design-system-react/components/card';
import SimpleDataTable from '@salesforce/design-system-react/components/simple-data-table';
import SimpleDataTableColumn from '@salesforce/design-system-react/components/simple-data-table/column';
import SimpleDataTableHighlightCell from '@salesforce/design-system-react/components/simple-data-table/highlight-cell';

const sampleItems = [
	{ id: '0', name: 'Cloudhub' },
	{ id: '1', name: 'Cloudhub + Anypoint Connectors' },
	{ id: '2', name: 'Cloud City' },
];

const WithoutHeader = () => (
	<Card
		bodyClassName="slds-grow slds-scrollable_y"
		className="slds-grid slds-grid_vertical"
		footer={<a href="#footer-link">Footer Link</a>}
		hasNoHeader
		style={{ height: '200px' }}
	>
		<SimpleDataTable id="SLDSSimpleDataTableExample-5" items={sampleItems}>
			<SimpleDataTableColumn label="Opportunity Name" property="name" truncate>
				<SimpleDataTableHighlightCell />
			</SimpleDataTableColumn>
		</SimpleDataTable>
	</Card>
);

export default WithoutHeader;
