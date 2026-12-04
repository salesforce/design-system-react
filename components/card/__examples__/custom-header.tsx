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

import MediaObject from '@salesforce/design-system-react/components/media-object';

const CustomHeader = () => (
	<Card
		id="CustomHeaderCard"
		header={
			<MediaObject
				body={
					<h2 className="slds-text-heading_small slds-truncate">
						Custom Media Object Header
					</h2>
				}
				figure={<Icon category="standard" name="account" size="small" />}
			/>
		}
		footer="Card Footer"
	>
		<SimpleDataTable id="SLDSSimpleDataTableExample-3" items={sampleItems}>
			<SimpleDataTableColumn label="Opportunity Name" property="name" truncate>
				<SimpleDataTableHighlightCell />
			</SimpleDataTableColumn>
		</SimpleDataTable>
	</Card>
);

export default CustomHeader;
