import { useState } from 'react';
import ExpandableSection from '@salesforce/design-system-react/components/expandable-section';

export default function ExpandableSectionControlled() {
	const [isOpen, setIsOpen] = useState(true);

	return (
		<ExpandableSection
			id="controlled-expandable-section"
			isOpen={isOpen}
			onToggleOpen={(event, data) => {
				setIsOpen(data.isOpen);
			}}
			title="Section Title"
		>
			<p>
				Aenean eu leo quam. Pellentesque ornare sem lacinia quam venenatis
				vestibulum. Fusce dapibus, tellus ac cursus commodo, tortor mauris
				condimentum nibh, ut fermentum massa justo sit amet risus. Lorem ipsum
				dolor sit amet, consectetur adipiscing elit. Nullam quis risus eget urna
				mollis ornare vel eu leo.
			</p>
		</ExpandableSection>
	);
}
