import Tooltip from '@salesforce/design-system-react/components/tooltip';
import Button from '@salesforce/design-system-react/components/button';

export default function TooltipButton() {
	return (
		<Tooltip
			id="tooltip"
			align="right"
			content="Tooltip with right alignment"
			trigger={<Button id="button" label="Hover or focus to Open" />}
		/>
	);
}
