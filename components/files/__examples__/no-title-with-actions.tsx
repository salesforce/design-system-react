import {
	Files,
	FilesFile,
	MenuDropdown,
} from '@salesforce/design-system-react';

export default function FilesNoTitleWithActions() {
	return (
		<Files>
			<FilesFile
				id="file-2"
				labels={{ title: 'Proposal.pdf' }}
				image="/assets/images/placeholder-img@16x9.jpg"
				hasNoVisibleTitle
				onClickDownload={() => {}}
				moreActionsDropdown={
					<MenuDropdown
						id="file-2-more-actions"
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
