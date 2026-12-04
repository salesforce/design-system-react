import Files from '@salesforce/design-system-react/components/files';
import File from '@salesforce/design-system-react/components/files/file';
import Icon from '@salesforce/design-system-react/components/icon';

export default function FilesGrid() {
	return (
		<Files>
			<File
				id="file-1"
				labels={{ title: 'Sales Presentation.pptx' }}
				assistiveText={{ image: 'Sales Presentation' }}
				icon={<Icon category="doctype" name="ppt" />}
				image="/assets/images/placeholder-img@16x9.jpg"
			/>
			<File
				id="file-2"
				labels={{ title: 'Q4 Report.pdf' }}
				assistiveText={{ image: 'Q4 Report' }}
				icon={<Icon category="doctype" name="pdf" />}
				image="/assets/images/placeholder-img@16x9.jpg"
			/>
			<File
				id="file-3"
				labels={{ title: 'Budget.xlsx' }}
				assistiveText={{ image: 'Budget' }}
				icon={<Icon category="doctype" name="excel" />}
				image="/assets/images/placeholder-img@16x9.jpg"
			/>
		</Files>
	);
}
