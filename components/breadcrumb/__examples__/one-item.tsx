import Breadcrumb from '@salesforce/design-system-react/components/breadcrumb';

const trail = [
	<a key="entity" href="#entity">
		Parent Entity
	</a>,
];

const OneItem = () => <Breadcrumb trail={trail} />;

export default OneItem;
