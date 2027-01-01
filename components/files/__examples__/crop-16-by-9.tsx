import { Files, FilesFile, Icon } from '@salesforce/design-system-react';

export default function FilesCrop16By9() {
	return (
		<Files crop="16-by-9">
			<FilesFile
				id="file-1"
				labels={{ title: 'Video.mp4' }}
				assistiveText={{ image: 'Video' }}
				icon={<Icon category="doctype" name="video" />}
				image="/assets/images/placeholder-img@16x9.jpg"
				crop="16-by-9"
			/>
			<FilesFile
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
