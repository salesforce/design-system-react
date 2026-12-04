import Files from '@salesforce/design-system-react/components/files';
import File from '@salesforce/design-system-react/components/files/file';
import Icon from '@salesforce/design-system-react/components/icon';

export default function FilesLoading() {
	return (
		<Files id="files-loading-example">
			<File
				id="file-without-title-loading"
				hasNoVisibleTitle
				labels={{
					title: 'Proposal.pdf',
				}}
				isLoading
			/>
			<File
				id="file-with-title-loading"
				icon={<Icon category="doctype" name="image" />}
				isLoading
				labels={{
					title: 'Proposal.pdf',
				}}
			/>
		</Files>
	);
}
