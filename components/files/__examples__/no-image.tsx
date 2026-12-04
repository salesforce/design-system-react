import Files from '@salesforce/design-system-react/components/files';
import File from '@salesforce/design-system-react/components/files/file';
import Icon from '@salesforce/design-system-react/components/icon';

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
