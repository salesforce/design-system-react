import Spinner from '@salesforce/design-system-react/components/spinner';

const sizes = ['xx-small', 'x-small', 'small', 'medium', 'large'] as const;

const AllSizes = () => (
	<div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
		{sizes.map((size) => (
			<div key={size} style={{ textAlign: 'center' }}>
				<Spinner size={size} hasContainer={false} placement="inline" />
				<div style={{ marginTop: '2rem', fontSize: '12px' }}>{size}</div>
			</div>
		))}
	</div>
);

export default AllSizes;
