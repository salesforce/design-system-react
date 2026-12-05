import Tooltip from '@salesforce/design-system-react/components/tooltip';

export default function TooltipBase() {
	return (
		<Tooltip
			id="base"
			align="top left"
			content="Sit nulla est ex deserunt exercitation anim occaecat. Nostrud ullamco deserunt aute id consequat veniam incididunt duis in sint irure nisi."
			variant="learnMore"
			dialogClassName="dialog-classname"
		/>
	);
}
