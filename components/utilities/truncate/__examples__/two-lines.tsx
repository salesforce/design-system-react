import { TextTruncate } from '@salesforce/design-system-react';

// The container width sets where the text is cut. `textTruncateChild` shows
// only when the text is cut.
const TwoLines = () => (
	<div style={{ width: '16rem' }}>
		<TextTruncate
			line={2}
			text="Cloud Kicks makes custom sneakers. Each pair is made to order, so a shipment can take up to three weeks to arrive."
			textTruncateChild={<a href="#more">More</a>}
		/>
	</div>
);

export default TwoLines;
