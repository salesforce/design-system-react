import { useState } from 'react';
import {
	Button,
	Card,
	CardEmpty,
	CardFilter,
	Icon,
	SimpleDataTable,
	SimpleDataTableColumn,
} from '@salesforce/design-system-react';

const sampleItems = [
	{ id: '1', name: 'Cloudhub' },
	{ id: '2', name: 'Cloudhub + Anypoint Connectors' },
	{ id: '3', name: 'Cloud City' },
];

// The filter narrows the items, "Delete All Items" empties the card and
// "Add Item" in the empty state brings the items back.
const RelatedListWithTable = () => {
	const [items, setItems] = useState(sampleItems);
	const [isFiltering, setIsFiltering] = useState(false);

	const isEmpty = items.length === 0;

	return (
		<div className="slds-grid slds-grid_vertical">
			<Card
				id="ExampleCard"
				filter={
					(!isEmpty || isFiltering) && (
						<CardFilter
							onChange={(event) => {
								const { value } = event.target as HTMLInputElement;
								setIsFiltering(true);
								setItems(
									sampleItems.filter((item) =>
										RegExp(value, 'i').test(item.name)
									)
								);
							}}
						/>
					)
				}
				headerActions={
					!isEmpty && (
						<Button
							label="Delete All Items"
							onClick={() => {
								setIsFiltering(false);
								setItems([]);
							}}
						/>
					)
				}
				heading="Releated Items"
				icon={<Icon category="standard" name="document" size="small" />}
				empty={
					isEmpty ? (
						<CardEmpty heading="No Related Items">
							<Button label="Add Item" onClick={() => setItems(sampleItems)} />
						</CardEmpty>
					) : null
				}
			>
				<SimpleDataTable items={items} id="SimpleDataTableExample-1">
					<SimpleDataTableColumn
						label="Opportunity Name"
						property="name"
						truncate
					/>
				</SimpleDataTable>
			</Card>
		</div>
	);
};

export default RelatedListWithTable;
