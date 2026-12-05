import Tooltip from '@salesforce/design-system-react/components/tooltip';

export default function TooltipLearnMore() {
	return (
		<Tooltip
			id="tooltip"
			align="top left"
			content="This is the exciting content of this tooltip. The content is so exciting that we cannot contain all we need to say within this tooltip."
			onClickTrigger={(event) => event.preventDefault()}
			variant="learnMore"
		/>
	);
}
