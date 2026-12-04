import { useState } from 'react';
import Pill from '@salesforce/design-system-react/components/pill';

const labels = {
	label: 'Pill Label',
	title: 'Full pill label verbiage mirrored here',
	removeTitle: 'Remove',
};

// Each pill is removed from the page when its remove button is clicked.
const Base = () => {
	const [linked, setLinked] = useState(true);
	const [unlinked, setUnlinked] = useState(true);
	const [truncated, setTruncated] = useState(true);

	return (
		<div className="slds-grid slds-grid_pull-padded-medium">
			<div className="slds-p-horizontal_medium">
				{linked ? (
					<Pill
						labels={labels}
						onClick={() => undefined}
						onRemove={() => setLinked(false)}
					/>
				) : null}
			</div>
			<div className="slds-p-horizontal_medium">
				{unlinked ? (
					<Pill labels={labels} onRemove={() => setUnlinked(false)} />
				) : null}
			</div>
			<div className="slds-p-horizontal_medium">
				{truncated ? (
					<div style={{ width: '220px', position: 'relative' }}>
						<div className="slds-pill_container">
							<Pill
								labels={{
									label:
										'Pill label that is longer than the area that contains it',
									removeTitle: 'Remove',
								}}
								onClick={() => undefined}
								onRemove={() => setTruncated(false)}
							/>
						</div>
					</div>
				) : null}
			</div>
		</div>
	);
};

export default Base;
