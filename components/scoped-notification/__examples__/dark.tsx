import ScopedNotification from '@salesforce/design-system-react/components/scoped-notification';

const Dark = () => (
	<ScopedNotification theme="dark">
		<p>
			It looks as if duplicates exist for this lead.{' '}
			<a href="#view-duplicates">View Duplicates.</a>
		</p>
	</ScopedNotification>
);

export default Dark;
