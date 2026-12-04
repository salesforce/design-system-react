import Files from '@salesforce/design-system-react/components/files';
import File from '@salesforce/design-system-react/components/files/file';
import Icon from '@salesforce/design-system-react/components/icon';

export default function FilesCrop16By9() {
	return (
		<Files crop="16-by-9">
			<File
				id="file-1"
				labels={{ title: 'Video.mp4' }}
				assistiveText={{ image: 'Video' }}
				icon={<Icon category="doctype" name="video" />}
				image="/assets/images/placeholder-img@16x9.jpg"
				crop="16-by-9"
			/>
			<File
				id="file-2"
				labels={{ title: 'Webinar.mp4' }}
				assistiveText={{ image: 'Webinar' }}
				icon={<Icon category="doctype" name="video" />}
				image="/assets/images/placeholder-img@16x9.jpg"
				crop="16-by-9"
			/>
		</Files>
	);
}
