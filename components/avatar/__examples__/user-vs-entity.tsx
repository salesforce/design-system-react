import Avatar from '@salesforce/design-system-react/components/avatar';

// A user avatar is a circle; an entity (account, record) avatar is a square.
const UserVsEntity = () => (
	<div style={{ display: 'flex', gap: '2rem' }}>
		<div style={{ textAlign: 'center' }}>
			<Avatar label="John Smith" variant="user" size="large" />
			<div style={{ marginTop: '0.5rem' }}>User (circle)</div>
		</div>
		<div style={{ textAlign: 'center' }}>
			<Avatar label="Acme Corp" variant="entity" size="large" />
			<div style={{ marginTop: '0.5rem' }}>Entity (square)</div>
		</div>
	</div>
);

export default UserVsEntity;
