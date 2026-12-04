import Files from '@salesforce/design-system-react/components/files';
import File from '@salesforce/design-system-react/components/files/file';
import Icon from '@salesforce/design-system-react/components/icon';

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
