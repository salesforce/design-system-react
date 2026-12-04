import { useState } from 'react';
import Accordion from '@salesforce/design-system-react/components/accordion';
import AccordionPanel from '@salesforce/design-system-react/components/accordion/panel';
import MenuDropdown from '@salesforce/design-system-react/components/menu-dropdown';

const initialItems = [
	{ id: '1', summary: 'Accordion Summary', details: 'Accordion details - A' },
	{ id: '2', summary: 'Accordion Summary', details: 'Accordion details - B' },
	{ id: '3', summary: 'Accordion Summary', details: 'Accordion details - C' },
];

// `panelContentActions` puts a menu in each panel's summary row. Here the
// "delete" option removes the panel.
const PanelActions = () => {
	const [items, setItems] = useState(initialItems);
	const [expandedId, setExpandedId] = useState<string | null>(null);
	return (
		<Accordion id="base-example-accordion">
			{items.map((item) => (
				<AccordionPanel
					key={item.id}
					id={item.id}
					expanded={expandedId === item.id}
					summary={item.summary}
					onTogglePanel={() =>
						setExpandedId((current) => (current === item.id ? null : item.id))
					}
					panelContentActions={
						<MenuDropdown
							id={`accordion-menu-${item.id}`}
							align="right"
							assistiveText={{ icon: 'More Options' }}
							buttonVariant="icon"
							buttonClassName="slds-shrink-none"
							iconCategory="utility"
							iconName="down"
							iconVariant="border-filled"
							iconSize="x-small"
							options={[
								{ label: 'delete', value: 'A0' },
								{ label: 'redo', value: 'B0' },
								{ label: 'activate', value: 'C0' },
							]}
							onSelect={(event, { option }) => {
								if (option.value === 'A0') {
									setItems((current) =>
										current.filter((other) => other.id !== item.id)
									);
								}
							}}
						/>
					}
				>
					{item.details}
				</AccordionPanel>
			))}
		</Accordion>
	);
};

export default PanelActions;
