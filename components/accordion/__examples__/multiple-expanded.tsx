import { useState } from 'react';
import Accordion from '@salesforce/design-system-react/components/accordion';
import AccordionPanel from '@salesforce/design-system-react/components/accordion/panel';

const panels = [
	{
		id: '1',
		summary: 'First Panel',
		content: 'First panel is expanded by default.',
	},
	{
		id: '2',
		summary: 'Second Panel',
		content: 'Open a second panel without closing the first.',
	},
	{ id: '3', summary: 'Third Panel', content: 'Third panel is collapsed.' },
];

// Each panel opens and closes on its own: keep one `expanded` flag per panel.
const MultipleExpanded = () => {
	const [expanded, setExpanded] = useState<Record<string, boolean>>({
		'1': true,
	});
	return (
		<Accordion id="accordion-example">
			{panels.map((panel) => (
				<AccordionPanel
					key={panel.id}
					id={panel.id}
					expanded={!!expanded[panel.id]}
					summary={panel.summary}
					onTogglePanel={() =>
						setExpanded((current) => ({
							...current,
							[panel.id]: !current[panel.id],
						}))
					}
				>
					<p>{panel.content}</p>
				</AccordionPanel>
			))}
		</Accordion>
	);
};

export default MultipleExpanded;
