declare const checkProps: (
	componentName: string,
	props: Record<string, unknown>,
	jsonDoc?: Record<string, unknown>
) => void;

export declare const checkRemovedNodeFields: (
	componentName: string,
	fields: { hasSelectedField: boolean; hasExpandedField: boolean }
) => void;

export default checkProps;
