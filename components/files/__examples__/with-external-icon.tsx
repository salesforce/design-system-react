import { Files, FilesFile, Icon } from '@salesforce/design-system-react';

export default function FilesWithExternalIcon() {
	return (
		<Files id="files-with-external-icon-example">
			<FilesFile
				id="file-with-external-icon"
				labels={{
					title: 'Proposal.pdf',
				}}
				icon={<Icon category="doctype" name="pdf" />}
				externalIcon={<Icon category="utility" name="salesforce1" />}
			/>
		</Files>
	);
}
