import ScopedNotification from '@salesforce/design-system-react/components/scoped-notification';

const MultipleNotifications = () => (
	<div className="slds-grid slds-grid_vertical slds-gutters">
		<ScopedNotification>
			<p>Default notification style.</p>
		</ScopedNotification>
		<ScopedNotification theme="light">
			<p>Light theme notification.</p>
		</ScopedNotification>
		<ScopedNotification theme="dark">
			<p>Dark theme notification.</p>
		</ScopedNotification>
	</div>
);

export default MultipleNotifications;
