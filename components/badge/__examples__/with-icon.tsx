import Badge from '@salesforce/design-system-react/components/badge';
import Icon from '@salesforce/design-system-react/components/icon';

// `iconAlignment` puts the icon before (the default) or after the content.
const WithIcon = () => (
	<>
		<Badge
			id="badge-base-example-icon-left"
			content="423 Credits Available"
			icon={<Icon category="utility" name="moneybag" size="xx-small" />}
		/>
		<Badge
			id="badge-base-example-icon-right"
			content="423 Credits Available"
			icon={<Icon category="utility" name="moneybag" size="xx-small" />}
			iconAlignment="right"
		/>
	</>
);

export default WithIcon;
