import { useState } from 'react';
import {
	Button,
	Checkbox,
	SimpleDataTable,
	SimpleDataTableInteractiveElement,
	SimpleDataTableInteractiveLink,
	type CheckboxChangeHandler,
	type SimpleDataTableColumnDef,
} from '@salesforce/design-system-react';

type Opportunity = {
	id: string;
	opportunityName: string;
	accountName: string;
	closeDate: string;
	stage: string;
	confidence: string;
	amount: string;
	contact: string;
};

const InteractiveButton = SimpleDataTableInteractiveElement(Button);
const InteractiveCheckBox = SimpleDataTableInteractiveElement(Checkbox);

// A component, so that each cell keeps its own checkbox state. `renderCell`
// passes the cell's `id`, which makes the checkbox id unique.
const InteractiveCellContent = ({ id }: { id: string }) => {
	const [checked, setChecked] = useState(false);
	const handleChange: CheckboxChangeHandler = (event, data) =>
		setChecked(data.checked);
	return (
		<>
			<InteractiveCheckBox
				id={`${id}-checkbox`}
				labels={{ label: 'Option' }}
				checked={checked}
				onChange={handleChange}
			/>
			<InteractiveButton label="Open" />
			<div>
				<SimpleDataTableInteractiveLink>
					Click me
				</SimpleDataTableInteractiveLink>
			</div>
		</>
	);
};

const renderInteractiveCell = (item: Opportunity, { id }: { id: string }) => (
	<InteractiveCellContent id={id} />
);

const columns: SimpleDataTableColumnDef<Opportunity>[] = [
	{
		label: 'Opportunity Name',
		property: 'opportunityName',
		primaryColumn: true,
		renderCell: renderInteractiveCell,
	},
	{ label: 'Account Name', property: 'accountName' },
	{ label: 'Amount', property: 'amount' },
	{ label: 'Contact', property: 'contact', renderCell: renderInteractiveCell },
];

const items: Opportunity[] = [
	{
		id: '8IKZHZZV80',
		opportunityName: 'Cloudhub',
		accountName: 'Cloudhub',
		closeDate: '4/14/2015',
		stage: 'Prospecting',
		confidence: '20%',
		amount: '$25k',
		contact: 'jrogers@cloudhub.com',
	},
	{
		id: '5GJOOOPWU7',
		opportunityName: 'Cloudhub + Anypoint Connectors',
		accountName: 'Cloudhub',
		closeDate: '4/14/2015',
		stage: 'Prospecting',
		confidence: '20%',
		amount: '$25k',
		contact: 'jrogers@cloudhub.com',
	},
	{
		id: '8IKZHZZV81',
		opportunityName: 'Cloudhub',
		accountName: 'Cloudhub',
		closeDate: '4/14/2015',
		stage: 'Prospecting',
		confidence: '20%',
		amount: '$25k',
		contact: 'jrogers@cloudhub.com',
	},
];

export default function SimpleDataTableInteractiveElementsTable() {
	return (
		<div style={{ overflow: 'auto' }}>
			<h3 className="slds-text-heading_medium slds-m-vertical_medium">
				Default Fluid Layout
			</h3>
			<SimpleDataTable
				items={items}
				id="SimpleDataTableExample-1-default"
				fixedLayout
				keyboardNavigation
				columns={columns}
			/>

			<h3 className="slds-text-heading_medium slds-m-vertical_medium">
				Striped
			</h3>
			<SimpleDataTable
				items={items}
				id="SimpleDataTableExample-1-striped"
				striped
				fixedLayout
				keyboardNavigation
				columns={columns}
			/>

			<h3 className="slds-text-heading_medium slds-m-vertical_medium">
				No Row Hover
			</h3>
			<SimpleDataTable
				items={items}
				id="SimpleDataTableExample-noRowHover"
				noRowHover
				fixedLayout
				keyboardNavigation
				columns={columns}
			/>

			<h3 className="slds-text-heading_medium slds-m-vertical_medium">
				Column Bordered
			</h3>
			<SimpleDataTable
				columnBordered
				items={items}
				id="SimpleDataTableExample-columnBordered"
				fixedLayout
				keyboardNavigation
				columns={columns}
			/>
		</div>
	);
}
