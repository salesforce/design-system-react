import {
	Files,
	FilesFile,
	Icon,
	MenuDropdown,
} from '@salesforce/design-system-react';

export default function FilesWithActions() {
	return (
		<Files>
			<FilesFile
				id="file-1"
				labels={{ title: 'Proposal.pdf' }}
				icon={<Icon category="doctype" name="pdf" />}
				image="/assets/images/placeholder-img@16x9.jpg"
				onClickDownload={() => {}}
				moreActionsDropdown={
					<MenuDropdown
						id="file-1-more-actions"
						align="right"
						iconCategory="utility"
						iconName="down"
						iconVariant="bare"
						options={[
							{ label: 'Menu Item One', value: 'A0' },
							{ label: 'Menu Item Two', value: 'B0' },
						]}
					/>
				}
			/>
		</Files>
	);
}
