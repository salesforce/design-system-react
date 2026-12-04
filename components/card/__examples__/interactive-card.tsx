import { useRef, useState } from 'react';
import Button from '@salesforce/design-system-react/components/button';
import Card from '@salesforce/design-system-react/components/card';
import CardEmpty from '@salesforce/design-system-react/components/card/empty';
import CardFilter from '@salesforce/design-system-react/components/card/filter';
import Icon from '@salesforce/design-system-react/components/icon';
import SimpleDataTable from '@salesforce/design-system-react/components/simple-data-table';
import SimpleDataTableColumn from '@salesforce/design-system-react/components/simple-data-table/column';
import SimpleDataTableHighlightCell from '@salesforce/design-system-react/components/simple-data-table/highlight-cell';

const sampleItems = [
	{ id: '0', name: 'Cloudhub' },
	{ id: '1', name: 'Cloudhub + Anypoint Connectors' },
	{ id: '2', name: 'Cloud City' },
];

// The card shows `filter` while it has items, and `empty` once it has none.
const InteractiveCard = () => {
	const [items, setItems] = useState(sampleItems);
	const [filter, setFilter] = useState<RegExp | null>(null);
	const nextId = useRef(3);

	const handleDeleteAll = () => {
		setFilter(null);
		setItems([]);
	};

	const handleAddItem = () => {
		setItems([
			{ id: String(nextId.current++), name: `New Item ${Date.now()}` },
			...items,
		]);
	};

	const displayItems = filter
		? items.filter((item) => filter.test(item.name))
		: items;
	const isEmpty = displayItems.length === 0;
	const heading =
		items.length > 0 ? `Related Items (${items.length})` : 'Related Items';

	return (
		<div className="slds-grid slds-grid_vertical">
			<Card
				id="InteractiveCard"
				filter={
					!isEmpty || filter ? (
						<CardFilter
							onChange={(event) => {
								const { value } = event.target as HTMLInputElement;
								setFilter(value !== '' ? RegExp(value, 'i') : null);
							}}
						/>
					) : null
				}
				headerActions={
					!isEmpty ? (
						<Button label="Delete All Items" onClick={handleDeleteAll} />
					) : (
						<Button label="New" onClick={handleAddItem} />
					)
				}
				footer="Card Footer"
				heading={heading}
				icon={<Icon category="standard" name="document" size="small" />}
				empty={isEmpty ? <CardEmpty heading="No Related Items" /> : null}
			>
				<SimpleDataTable id="SLDSSimpleDataTableExample-2" items={displayItems}>
					<SimpleDataTableColumn
						label="Opportunity Name"
						property="name"
						truncate
					>
						<SimpleDataTableHighlightCell search={filter ?? undefined} />
					</SimpleDataTableColumn>
				</SimpleDataTable>
			</Card>
		</div>
	);
};

export default InteractiveCard;
