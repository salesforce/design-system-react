import { Files, FilesFile, Icon } from '@salesforce/design-system-react';

export default function FilesGrid() {
	return (
		<Files>
			<FilesFile
				id="file-1"
				labels={{ title: 'Sales Presentation.pptx' }}
				assistiveText={{ image: 'Sales Presentation' }}
				icon={<Icon category="doctype" name="ppt" />}
				image="/assets/images/placeholder-img@16x9.jpg"
			/>
			<FilesFile
				id="file-2"
				labels={{ title: 'Q4 Report.pdf' }}
				assistiveText={{ image: 'Q4 Report' }}
				icon={<Icon category="doctype" name="pdf" />}
				image="/assets/images/placeholder-img@16x9.jpg"
			/>
			<FilesFile
				id="file-3"
				labels={{ title: 'Budget.xlsx' }}
				assistiveText={{ image: 'Budget' }}
				icon={<Icon category="doctype" name="excel" />}
				image="/assets/images/placeholder-img@16x9.jpg"
			/>
		</Files>
	);
}
