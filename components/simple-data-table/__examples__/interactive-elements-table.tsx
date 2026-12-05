import { useState } from 'react';
import type { CheckboxChangeHandler } from '@salesforce/design-system-react/components/checkbox';
import type {
	SimpleDataTableCellProps,
	SimpleDataTableItem,
} from '@salesforce/design-system-react/components/simple-data-table/types';

import SimpleDataTable from '@salesforce/design-system-react/components/simple-data-table';
import SimpleDataTableColumn from '@salesforce/design-system-react/components/simple-data-table/column';
import SimpleDataTableCell from '@salesforce/design-system-react/components/simple-data-table/cell';
import SimpleDataTableInteractiveElement from '@salesforce/design-system-react/components/simple-data-table/interactive-element';
import SimpleDataTableInteractiveLink from '@salesforce/design-system-react/components/simple-data-table/interactive-link';
import Button from '@salesforce/design-system-react/components/button';
import Checkbox from '@salesforce/design-system-react/components/checkbox';

const InteractiveButton = SimpleDataTableInteractiveElement(Button);
const InteractiveCheckBox = SimpleDataTableInteractiveElement(Checkbox);

const CustomSimpleDataTableCell = ({
	id,
	...props
}: SimpleDataTableCellProps) => {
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
