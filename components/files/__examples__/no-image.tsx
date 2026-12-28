import { File, Files, Icon } from '@salesforce/design-system-react';

export default function FilesNoImage() {
	return (
		<Files id="files-with-no-image-example">
			<File
				id="file-with-no-image"
				labels={{
					title: 'Proposal.pdf',
				}}
				icon={<Icon category="doctype" name="pdf" />}
			/>
		</Files>
	);
}
