import {
	MenuDropdown,
	Files,
	FilesFile,
	FilesMoreFiles,
	Icon,
} from '@salesforce/design-system-react';

export default function FilesActions() {
	return (
		<Files id="files-with-actions-example">
			<FilesFile
				id="file-without-title"
				image="/assets/images/placeholder-img@16x9.jpg"
				hasNoVisibleTitle
				labels={{
					title: 'Proposal.pdf',
				}}
				onClickDownload={() => {}}
				moreActionsDropdown={
					<MenuDropdown
						id="file-more-actions"
						iconCategory="utility"
						iconName="down"
						iconVariant="bare"
						align="right"
						menuStyle={{ minWidth: '50px', width: '125px' }}
						options={[
							{ label: 'Menu Item One', value: 'A0' },
							{ label: 'Menu Item Two', value: 'B0' },
						]}
					/>
				}
			/>
			<FilesFile
				id="file-with-title"
				href="https://example.com"
				labels={{
					title: 'Proposal.pdf',
				}}
				icon={<Icon category="doctype" name="pdf" />}
				image="/assets/images/placeholder-img@16x9.jpg"
				onClickDownload={() => {}}
				moreActionsDropdown={
					<MenuDropdown
						id="file-with-title-more-actions"
						iconCategory="utility"
						iconName="down"
						iconVariant="bare"
						align="right"
						menuStyle={{ minWidth: '50px', width: '125px' }}
						options={[
							{ label: 'Menu Item One', value: 'A0' },
							{ label: 'Menu Item Two', value: 'B0' },
						]}
					/>
				}
			/>
			<FilesMoreFiles
				id="more-file-card"
				count="22+"
				image="/assets/images/placeholder-img@16x9.jpg"
			/>
		</Files>
	);
}
