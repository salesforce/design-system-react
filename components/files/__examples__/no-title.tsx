import Files from '@salesforce/design-system-react/components/files';
import File from '@salesforce/design-system-react/components/files/file';

export default function FilesNoTitle() {
	return (
		<Files id="files-with-no-title-example">
			<File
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
