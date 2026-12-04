import Badge from '@salesforce/design-system-react/components/badge';

const AllColorVariants = () => (
	<div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
		<Badge content="Default" />
		<Badge content="Inverse" color="inverse" />
		<Badge content="Light" color="light" />
		<Badge content="Info" color="info" />
		<Badge content="Success" color="success" />
		<Badge content="Warning" color="warning" />
		<Badge content="Error" color="error" />
	</div>
);

export default AllColorVariants;
