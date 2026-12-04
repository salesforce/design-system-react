import Avatar from '@salesforce/design-system-react/components/avatar';

// With no image, label or initials, the avatar shows the user icon.
const UserIcon = () => (
	<Avatar
		assistiveText={{ icon: 'User Icon Avatar' }}
		title="User Icon Avatar"
		variant="user"
	/>
);

export default UserIcon;
