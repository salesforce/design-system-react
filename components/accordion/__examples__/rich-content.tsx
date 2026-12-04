import { useState } from 'react';
import Accordion from '@salesforce/design-system-react/components/accordion';
import AccordionPanel from '@salesforce/design-system-react/components/accordion/panel';

// A panel can hold any markup, here an SLDS description list.
const RichContent = () => {
	const [expandedId, setExpandedId] = useState<string | null>('details');
	const toggle = (id: string) =>
		setExpandedId((current) => (current === id ? null : id));
	return (
		<Accordion id="rich-content-accordion">
			<AccordionPanel
				id="details"
				expanded={expandedId === 'details'}
				summary="Account Details"
				onTogglePanel={() => toggle('details')}
			>
				<dl className="slds-list_horizontal slds-wrap">
					<dt className="slds-item_label slds-text-color_weak slds-truncate">
						Name:
					</dt>
					<dd className="slds-item_detail slds-truncate">Acme Corporation</dd>
					<dt className="slds-item_label slds-text-color_weak slds-truncate">
						Industry:
					</dt>
					<dd className="slds-item_detail slds-truncate">Technology</dd>
				</dl>
			</AccordionPanel>
			<AccordionPanel
				id="contact"
				expanded={expandedId === 'contact'}
				summary="Contact Information"
				onTogglePanel={() => toggle('contact')}
			>
				<dl className="slds-list_horizontal slds-wrap">
					<dt className="slds-item_label slds-text-color_weak slds-truncate">
						Email:
					</dt>
					<dd className="slds-item_detail slds-truncate">contact@acme.com</dd>
					<dt className="slds-item_label slds-text-color_weak slds-truncate">
						Phone:
					</dt>
					<dd className="slds-item_detail slds-truncate">(555) 123-4567</dd>
				</dl>
			</AccordionPanel>
		</Accordion>
	);
};

export default RichContent;
