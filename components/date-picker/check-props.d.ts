declare function checkProps(
	componentName: string,
	// The props of the component. The checks read them by name.
	props: object,
	jsonDoc?: unknown
): void;

export default checkProps;
