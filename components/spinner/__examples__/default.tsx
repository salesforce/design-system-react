import Spinner from '@salesforce/design-system-react/components/spinner';

// The spinner covers its nearest positioned parent.
const Default = () => (
	<div style={{ position: 'relative', height: '5rem' }}>
		<Spinner
			size="small"
			variant="base"
			assistiveText={{ label: 'Main Frame Loading...' }}
		/>
	</div>
);

export default Default;
