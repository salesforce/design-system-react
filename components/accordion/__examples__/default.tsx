import { useState } from 'react';
import Accordion from '@salesforce/design-system-react/components/accordion';
import AccordionPanel from '@salesforce/design-system-react/components/accordion/panel';

const panels = [
	{
		id: '1',
		summary: 'Accordion Panel 1',
		content: 'Panel 1 content goes here.',
	},
	{
		id: '2',
		summary: 'Accordion Panel 2',
		content: 'Panel 2 content goes here.',
	},
	{
		id: '3',
		summary: 'Accordion Panel 3',
		content: 'Panel 3 content goes here.',
	},
];

// `expanded` is controlled: keep it in state and flip it in `onTogglePanel`.
// Opening a panel closes the others.
const Default = () => {
	const [expandedId, setExpandedId] = useState<string | null>('1');
	return (
		<Accordion id="accordion-example">
			{panels.map((panel) => (
				<AccordionPanel
					key={panel.id}
					id={panel.id}
					expanded={expandedId === panel.id}
					summary={panel.summary}
					onTogglePanel={() =>
						setExpandedId((current) => (current === panel.id ? null : panel.id))
					}
				>
					<p>{panel.content}</p>
				</AccordionPanel>
			))}
		</Accordion>
	);
};

export default Default;
