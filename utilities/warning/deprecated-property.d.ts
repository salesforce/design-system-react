declare function deprecatedProperty(
	control: string,
	propValue: unknown,
	oldProp: string,
	newProp?: string,
	comment?: string,
	silenceDeprecatedPropertyWarning?: boolean,
	options?: {
		/** The release that removes the prop. Defaults to `REMOVAL_VERSION`. */
		removalVersion?: string;
	}
): void;

export default deprecatedProperty;
