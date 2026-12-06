import { Button, Tooltip } from '@salesforce/design-system-react';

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
