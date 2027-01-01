import {
	Button,
	TrialBar,
	TrialBarButton,
	TrialBarDropdown,
} from '@salesforce/design-system-react';

const Default = () => (
	<div>
		<TrialBar
			actions={<Button variant="success" label="Subscribe Now" />}
			labels={{ timeLeft: '30', timeLeftAfter: 'days left in trial' }}
		>
			<TrialBarButton label="Take the salesforce tour" />
			<TrialBarDropdown
				assistiveText={{ icon: 'Dropdown' }}
				id="dropdown"
				label="Choose your tour"
				options={[
					{ label: 'Conquer Your Cases', value: 'item1' },
					{ label: 'Automate For Speed', value: 'item2' },
					{ label: 'Share Your Knowledge', value: 'item3' },
					{ label: 'Finish it up in a Flash', value: 'item4' },
					{ type: 'divider' },
					{
						label: 'Import Contacts and Accounts',
						value: 'item5',
						leftIcon: { name: 'upload', category: 'utility' },
					},
				]}
				value={['item1']}
			/>
		</TrialBar>
	</div>
);

export default Default;
