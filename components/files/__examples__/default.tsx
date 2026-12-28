import { File, Files, Icon } from '@salesforce/design-system-react';

export default function FilesDefault() {
	return (
		<Files id="files-default-example">
			<File
				id="file-default-example"
				labels={{
					title: 'Proposal.pdf',
				}}
				assistiveText={{
					image: 'Placeholder image',
				}}
				icon={<Icon category="doctype" name="pdf" />}
				image="/assets/images/placeholder-img@16x9.jpg"
			/>
		</Files>
	);
}
