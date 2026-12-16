import { Files, FilesFile } from '@salesforce/design-system-react';

export default function FilesNoTitle() {
	return (
		<Files id="files-with-no-title-example">
			<FilesFile
				id="file-with-no-title"
				labels={{
					title: 'Proposal.pdf',
				}}
				hasNoVisibleTitle
				image="/assets/images/placeholder-img@16x9.jpg"
				onClickImage={(event) => {
					event.preventDefault();
				}}
			/>
		</Files>
	);
}
