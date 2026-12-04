import { useState } from 'react';
import Pill from '@salesforce/design-system-react/components/pill';

// Each pill is removed from the container when its remove button is clicked.
const MultiplePills = () => {
	const [pills, setPills] = useState(['Pill 1', 'Pill 2', 'Pill 3']);

	return (
		<div className="slds-pill_container">
			{pills.map((label) => (
				<Pill
					key={label}
					labels={{ label, removeTitle: 'Remove' }}
					onRemove={() =>
						setPills((current) => current.filter((pill) => pill !== label))
					}
				/>
			))}
		</div>
	);
};

export default MultiplePills;
