import Icon from '@salesforce/design-system-react/components/icon';
import ScopedNotification from '@salesforce/design-system-react/components/scoped-notification';

// `icon` replaces the default info icon.
const CustomIcon = () => (
	<ScopedNotification
		icon={
			<Icon
				assistiveText={{ label: 'Warning' }}
				category="utility"
				colorVariant="warning"
				name="warning"
				size="small"
			/>
		}
		theme="light"
	>
		Einstein needs more data to prepare your results. Check back later.
	</ScopedNotification>
);

export default CustomIcon;
