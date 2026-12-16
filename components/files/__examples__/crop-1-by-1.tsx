import { Files, FilesFile, Icon } from '@salesforce/design-system-react';

export default function FilesCrop1By1() {
	return (
		<Files crop="1-by-1">
			<FilesFile
				id="file-1"
				labels={{ title: 'Avatar.png' }}
				assistiveText={{ image: 'Avatar' }}
				icon={<Icon category="doctype" name="image" />}
				image="/assets/images/placeholder-img@16x9.jpg"
				crop="1-by-1"
			/>
			<FilesFile
				id="file-2"
				labels={{ title: 'Logo.svg' }}
				assistiveText={{ image: 'Logo' }}
				icon={<Icon category="doctype" name="image" />}
				image="/assets/images/placeholder-img@16x9.jpg"
				crop="1-by-1"
			/>
			<FilesFile
				id="file-3"
				labels={{ title: 'Icon.png' }}
				assistiveText={{ image: 'Icon' }}
				icon={<Icon category="doctype" name="image" />}
				image="/assets/images/placeholder-img@16x9.jpg"
				crop="1-by-1"
			/>
		</Files>
	);
}
