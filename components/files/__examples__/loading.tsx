import { Files, FilesFile, Icon } from '@salesforce/design-system-react';

export default function FilesLoading() {
	return (
		<Files id="files-loading-example">
			<FilesFile
				id="file-without-title-loading"
				hasNoVisibleTitle
				labels={{
					title: 'Proposal.pdf',
				}}
				isLoading
			/>
			<FilesFile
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
