import Avatar from '@salesforce/design-system-react/components/avatar';

// With no image, label or initials, the avatar shows the entity icon.
const EntityIcon = () => (
	<Avatar
		assistiveText={{ icon: 'Avatar icon avatar' }}
		title="Avatar entity icon"
		variant="entity"
	/>
);

export default EntityIcon;
