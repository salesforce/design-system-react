import { useState } from 'react';
import {
	Button,
	Checkbox,
	SimpleDataTable,
	SimpleDataTableCell,
	SimpleDataTableColumn,
	SimpleDataTableInteractiveElement,
	SimpleDataTableInteractiveLink,
	type CheckboxChangeHandler,
	type SimpleDataTableCellProps,
	type SimpleDataTableItem,
} from '@salesforce/design-system-react';

const InteractiveButton = SimpleDataTableInteractiveElement(Button);
const InteractiveCheckBox = SimpleDataTableInteractiveElement(Checkbox);

// The table passes each cell an `id`, which `SimpleDataTableCellProps` does
// not declare.
const CustomSimpleDataTableCell = ({
	id,
	...props
}: SimpleDataTableCellProps & { id?: string }) => {
	const [checked, setChecked] = useState(false);
	const handleChange: CheckboxChangeHandler = (event, data) =>
		setChecked(data.checked);
	const cell = (
		<SimpleDataTableCell {...props}>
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
		</SimpleDataTableCell>
	);
	return cell;
};

const columns = [
	<SimpleDataTableColumn
		key="opportunity"
		label="Opportunity Name"
		property="opportunityName"
		primaryColumn
	>
		<CustomSimpleDataTableCell />
	</SimpleDataTableColumn>,
	<SimpleDataTableColumn
		key="account-name"
		label="Account Name"
		property="accountName"
	/>,
	<SimpleDataTableColumn key="amount" label="Amount" property="amount" />,
	<SimpleDataTableColumn key="contact" label="Contact" property="contact">
		<CustomSimpleDataTableCell />
	</SimpleDataTableColumn>,
];

const items: SimpleDataTableItem[] = [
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
			>
				{columns}
			</SimpleDataTable>

			<h3 className="slds-text-heading_medium slds-m-vertical_medium">
				Striped
			</h3>
			<SimpleDataTable
				items={items}
				id="SimpleDataTableExample-1-striped"
				striped
				fixedLayout
				keyboardNavigation
			>
				{columns}
			</SimpleDataTable>

			<h3 className="slds-text-heading_medium slds-m-vertical_medium">
				No Row Hover
			</h3>
			<SimpleDataTable
				items={items}
				id="SimpleDataTableExample-noRowHover"
				noRowHover
				fixedLayout
				keyboardNavigation
			>
				{columns}
			</SimpleDataTable>

			<h3 className="slds-text-heading_medium slds-m-vertical_medium">
				Column Bordered
			</h3>
			<SimpleDataTable
				columnBordered
				items={items}
				id="SimpleDataTableExample-columnBordered"
				fixedLayout
				keyboardNavigation
			>
				{columns}
			</SimpleDataTable>
		</div>
	);
}
