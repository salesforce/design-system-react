import Avatar from '@salesforce/design-system-react/components/avatar';

const sizes = ['x-small', 'small', 'medium', 'large'] as const;

const AllSizes = () => (
	<div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end' }}>
		{sizes.map((size) => (
			<div key={size} style={{ textAlign: 'center' }}>
				<Avatar label="John Smith" variant="user" size={size} />
				<div style={{ marginTop: '0.5rem', fontSize: '12px' }}>{size}</div>
			</div>
		))}
	</div>
);

export default AllSizes;
