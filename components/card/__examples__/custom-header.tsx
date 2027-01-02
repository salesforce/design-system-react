import {
	Card,
	Icon,
	MediaObject,
	SimpleDataTable,
} from '@salesforce/design-system-react';

const sampleItems = [
	{ id: '0', name: 'Cloudhub' },
	{ id: '1', name: 'Cloudhub + Anypoint Connectors' },
	{ id: '2', name: 'Cloud City' },
];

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
		<SimpleDataTable
			id="SLDSSimpleDataTableExample-3"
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

export default CustomHeader;
