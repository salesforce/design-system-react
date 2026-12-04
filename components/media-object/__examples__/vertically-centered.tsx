import Icon from '@salesforce/design-system-react/components/icon';
import MediaObject from '@salesforce/design-system-react/components/media-object';

// `verticalCenter` aligns the figure with the middle of the body.
const VerticallyCentered = () => (
	<MediaObject
		body="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Fugiat minus molestias reprehenderit consequuntur sapiente. Modi veritatis totam accusantium numquam assumenda. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Fugiat minus molestias reprehenderit consequuntur sapiente. Modi veritatis totam accusantium numquam assumenda."
		figure={<Icon category="standard" name="user" size="large" />}
		verticalCenter
	/>
);

export default VerticallyCentered;
