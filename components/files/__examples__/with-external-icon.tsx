import { File, Files, Icon } from '@salesforce/design-system-react';

export default function FilesWithExternalIcon() {
	return (
		<Files id="files-with-external-icon-example">
			<File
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
