import { Breadcrumb } from '@salesforce/design-system-react';

const trail = [
	<a key="parent-entity" id="parent-entity" href="#entity">
		Parent Entity
	</a>,
	<a key="parent-record" href="#record">
		Parent Record Name
	</a>,
];

const Base = () => (
	<Breadcrumb assistiveText={{ label: 'Two item breadcrumb' }} trail={trail} />
);

export default Base;
