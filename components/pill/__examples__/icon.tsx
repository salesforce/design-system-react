import { useState } from 'react';
import Avatar from '@salesforce/design-system-react/components/avatar';
import Icon from '@salesforce/design-system-react/components/icon';
import Pill from '@salesforce/design-system-react/components/pill';

const labels = {
	label: 'Pill Label',
	title: 'Full pill label verbiage mirrored here',
	removeTitle: 'Remove',
};

// A pill takes an `icon` or an `avatar`; `hasError` marks it as invalid.
const WithIcon = () => {
	const [pill1, setPill1] = useState(true);
	const [pill2, setPill2] = useState(true);
	const [pill3, setPill3] = useState(true);

	return (
		<div className="slds-grid slds-grid_pull-padded-medium">
			<div className="slds-p-horizontal_medium">
				{pill1 ? (
					<Pill
						labels={labels}
						icon={<Icon title="Account" category="standard" name="account" />}
						onClick={() => undefined}
						onRemove={() => setPill1(false)}
					/>
				) : null}
			</div>
			<div className="slds-p-horizontal_medium">
				{pill2 ? (
					<Pill
						labels={labels}
						avatar={
							<Avatar
								variant="user"
								title="User avatar"
								imgSrc="https://lightningdesignsystem.com/assets/images/avatar2.jpg"
							/>
						}
						onClick={() => undefined}
						onRemove={() => setPill2(false)}
					/>
				) : null}
			</div>
			<div className="slds-p-horizontal_medium">
				{pill3 ? (
					<Pill
						labels={labels}
						hasError
						icon={
							<Icon
								title="Error"
								category="utility"
								name="warning"
								className="slds-icon-text-error"
							/>
						}
						onClick={() => undefined}
						onRemove={() => setPill3(false)}
					/>
				) : null}
			</div>
		</div>
	);
};

export default WithIcon;
